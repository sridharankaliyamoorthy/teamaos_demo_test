from __future__ import annotations

import os
from dataclasses import dataclass
from typing import Dict, List, Optional

import json

import httpx


DEFAULT_THEMES = [
    "No LLM configured. Provide INGESTION_LLM_PROVIDER or fallback to manual themes.",
]


@dataclass
class LLMConfig:
    provider: str
    model: str
    api_key: Optional[str] = None
    endpoint: Optional[str] = None

    @classmethod
    def from_env(cls) -> "LLMConfig":
        """
        Load LLM configuration from environment variables.
        
        Default: "heuristic" (no external AI, zero privacy risk)
        Recommended: "ollama" (self-hosted, EU-compliant)
        Optional: "openai" (⚠️ REQUIRES EU deployment - Azure OpenAI EU region only)
        
        For hackathon compliance:
        - Use "heuristic" or "ollama" for production
        - "openai" only if Azure OpenAI EU is properly configured
        - NEVER use US-based OpenAI API with real educational data
        """
        provider = os.getenv("INGESTION_LLM_PROVIDER", "heuristic").lower()
        # Default model depends on provider
        if provider == "ollama":
            model = os.getenv("INGESTION_LLM_MODEL", "llama3")
        else:
            model = os.getenv("INGESTION_LLM_MODEL", "gpt-4o-mini")
        api_key = os.getenv("OPENAI_API_KEY")
        endpoint = os.getenv("OLLAMA_ENDPOINT", "http://localhost:11434")

        return cls(provider=provider, model=model, api_key=api_key, endpoint=endpoint)


class LLMClient:
    def __init__(self, config: LLMConfig) -> None:
        self.config = config

    def extract_themes(self, text: str) -> List[str]:
        provider = self.config.provider

        if provider == "openai" and self.config.api_key:
            return self._extract_with_openai(text)
        if provider == "ollama":
            return self._extract_with_ollama(text)
        if provider == "heuristic":
            return self._extract_with_heuristic(text)

        return DEFAULT_THEMES

    def _extract_with_openai(self, text: str) -> List[str]:
        """
        Extract themes using OpenAI API.
        
        ⚠️ HACKATHON COMPLIANCE WARNING:
        - This uses US-based OpenAI API endpoint
        - For production/hackathon: Use Azure OpenAI (EU region) instead
        - Or use Ollama (self-hosted) for EU compliance
        - This method should only be used for development/testing
        """
        # TODO: Update to use Azure OpenAI EU endpoint for production
        # Example: https://your-resource.openai.azure.com/openai/deployments/...
        
        headers = {
            "Authorization": f"Bearer {self.config.api_key}",
            "Content-Type": "application/json",
        }
        body: Dict[str, object] = {
            "model": self.config.model,
            "messages": [
                {
                    "role": "system",
                    "content": (
                        "You are a helpful assistant that summarises qualitative datasets. "
                        "Extract 3-5 key themes. Respond with a JSON array of strings."
                    ),
                },
                {
                    "role": "user",
                    "content": text[:6000],
                },
            ],
            "response_format": {"type": "json_schema", "json_schema": {"name": "themes", "schema": {
                "type": "object",
                "properties": {"themes": {"type": "array", "items": {"type": "string"}}},
                "required": ["themes"],
            }}},
        }

        with httpx.Client(timeout=30.0) as client:
            # ⚠️ WARNING: This uses US-based OpenAI. For production, use Azure OpenAI EU.
            response = client.post("https://api.openai.com/v1/chat/completions", json=body, headers=headers)
            response.raise_for_status()
            payload = response.json()

        themes: List[str]
        try:
            content = payload["choices"][0]["message"]["content"]
            data = json.loads(content)
            raw_themes = data.get("themes", [])
            themes = [str(item) for item in raw_themes]
        except Exception:
            themes = DEFAULT_THEMES
        return themes

    def _extract_with_ollama(self, text: str) -> List[str]:
        """
        Extract themes using Ollama (self-hosted LLM).
        
        Uses /api/chat endpoint (Ollama v0.1.0+) for better compatibility.
        Falls back to /api/generate for older Ollama versions.
        """
        # Try /api/chat first (newer Ollama versions)
        chat_endpoint = self.config.endpoint.rstrip("/") + "/api/chat"
        chat_body = {
            "model": self.config.model,
            "messages": [
                {
                    "role": "system",
                    "content": "You are a helpful assistant that extracts key themes from qualitative datasets. Return a JSON array of 3-5 short theme strings."
                },
                {
                    "role": "user",
                    "content": f"Extract 3 to 5 key themes from the following qualitative dataset. Return them as a JSON array of short strings.\n\n{text[:6000]}"
                }
            ],
            "format": "json",
            "stream": False
        }

        try:
            with httpx.Client(timeout=60.0) as client:
                # Try /api/chat endpoint (newer Ollama)
                try:
                    response = client.post(chat_endpoint, json=chat_body)
                    response.raise_for_status()
                    payload = response.json()
                    
                    # Parse response from /api/chat
                    if isinstance(payload, dict) and "message" in payload:
                        content = payload["message"].get("content", "")
                        try:
                            data = json.loads(content)
                            # Handle different response formats
                            if isinstance(data, list):
                                # Direct array of strings
                                themes = [str(item) for item in data]
                            elif isinstance(data, dict):
                                # Object with themes array
                                raw_themes = data.get("themes", [])
                                if raw_themes:
                                    # Handle array of objects with "name" field
                                    if isinstance(raw_themes[0], dict):
                                        themes = [str(t.get("name", t)) for t in raw_themes]
                                    else:
                                        themes = [str(t) for t in raw_themes]
                                else:
                                    themes = []
                            else:
                                themes = []
                            return themes if themes else DEFAULT_THEMES
                        except json.JSONDecodeError:
                            # If not JSON, try to extract themes from text
                            # Look for list-like patterns in the text
                            import re
                            # Try to find JSON array in text
                            array_match = re.search(r'\[.*?\]', content, re.DOTALL)
                            if array_match:
                                try:
                                    data = json.loads(array_match.group())
                                    if isinstance(data, list):
                                        themes = [str(item) for item in data if item]
                                        if themes:
                                            return themes
                                except:
                                    pass
                            return DEFAULT_THEMES
                except (httpx.HTTPError, KeyError):
                    # Fallback to /api/generate (older Ollama versions)
                    generate_endpoint = self.config.endpoint.rstrip("/") + "/api/generate"
                    generate_body = {
                        "model": self.config.model,
                        "prompt": (
                            "Extract 3 to 5 key themes from the following qualitative dataset. "
                            "Return them as a JSON array of short strings.\n\n"
                            f"{text[:6000]}"
                        ),
                        "format": "json",
                    }
                    response = client.post(generate_endpoint, json=generate_body)
                    response.raise_for_status()
                    payload = response.json()
                    
                    # Parse response from /api/generate
                    if isinstance(payload, dict) and "response" in payload:
                        data = json.loads(payload["response"])
                        if isinstance(data, list):
                            themes = [str(item) for item in data]
                        else:
                            raw_themes = data.get("themes", [])
                            themes = [str(item) for item in raw_themes]
                        return themes if themes else DEFAULT_THEMES
        except Exception as e:
            # If Ollama fails, return default themes
            print(f"⚠️ Ollama error: {e}")
            return DEFAULT_THEMES
        
        return DEFAULT_THEMES

    @staticmethod
    def _extract_with_heuristic(text: str) -> List[str]:
        words = [word.strip(".,!?\"'()[]") for word in text.lower().split()]
        freq: Dict[str, int] = {}
        stopwords = {
            "the",
            "and",
            "to",
            "a",
            "of",
            "in",
            "that",
            "for",
            "with",
            "is",
            "on",
            "it",
            "as",
            "are",
            "was",
            "were",
            "be",
            "by",
            "this",
            "or",
            "an",
            "from",
        }
        for word in words:
            if len(word) < 4 or word in stopwords:
                continue
            freq[word] = freq.get(word, 0) + 1

        ranked = sorted(freq.items(), key=lambda item: item[1], reverse=True)
        return [word for word, _ in ranked[:5]] or DEFAULT_THEMES

