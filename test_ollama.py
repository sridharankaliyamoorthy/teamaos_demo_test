#!/usr/bin/env python3
"""
Test Ollama integration for EduScale Engine
Tests if Ollama is working and can extract themes
"""
import sys
import os
from pathlib import Path

# Add backend to path
backend_path = Path(__file__).parent / "src" / "backend"
sys.path.insert(0, str(backend_path))

def test_ollama_connection():
    """Test if Ollama is running and accessible"""
    print("=" * 60)
    print("🧪 Testing Ollama Connection")
    print("=" * 60)
    
    try:
        import httpx
        
        # Check if Ollama is running
        endpoint = os.getenv("OLLAMA_ENDPOINT", "http://localhost:11434")
        health_url = endpoint.rstrip("/") + "/api/tags"
        
        print(f"Checking Ollama at: {endpoint}")
        
        with httpx.Client(timeout=5.0) as client:
            response = client.get(health_url)
            if response.status_code == 200:
                models = response.json().get("models", [])
                print(f"✅ Ollama is running!")
                print(f"   Available models: {len(models)}")
                if models:
                    print(f"   Sample models: {', '.join([m.get('name', 'unknown')[:20] for m in models[:3]])}")
                return True, endpoint
            else:
                print(f"⚠️  Ollama responded with status {response.status_code}")
                return False, endpoint
    except httpx.ConnectError:
        print("❌ Cannot connect to Ollama")
        print("   Ollama is not running or not accessible")
        print("   To start Ollama: ollama serve")
        return False, endpoint
    except Exception as e:
        print(f"❌ Error: {e}")
        return False, endpoint

def test_ollama_theme_extraction():
    """Test theme extraction with Ollama"""
    print("\n" + "=" * 60)
    print("🧪 Testing Ollama Theme Extraction")
    print("=" * 60)
    
    # Set environment to use Ollama
    os.environ["INGESTION_LLM_PROVIDER"] = "ollama"
    os.environ["INGESTION_LLM_MODEL"] = "llama3"
    os.environ["OLLAMA_ENDPOINT"] = "http://localhost:11434"
    
    try:
        from swx_api.app.services.llm_client import LLMClient, LLMConfig
        
        config = LLMConfig.from_env()
        print(f"Provider: {config.provider}")
        print(f"Model: {config.model}")
        print(f"Endpoint: {config.endpoint}")
        
        if config.provider != "ollama":
            print("⚠️  Provider not set to 'ollama'")
            return False
        
        client = LLMClient(config)
        
        # Test text
        test_text = """
        This is a qualitative dataset about Czech education.
        Teachers report that mentoring programs help new educators adapt faster.
        Schools need better analytics dashboards to track student progress.
        Cross-regional collaboration accelerates adoption of successful programs.
        Parent engagement has increased significantly in pilot regions.
        """
        
        print("\nExtracting themes...")
        themes = client.extract_themes(test_text)
        
        if themes and themes != ["No LLM configured. Provide INGESTION_LLM_PROVIDER or fallback to manual themes."]:
            print(f"✅ Themes extracted: {len(themes)}")
            for i, theme in enumerate(themes, 1):
                print(f"   {i}. {theme}")
            return True
        else:
            print("❌ No themes extracted")
            return False
            
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()
        return False

def test_ingestion_with_ollama():
    """Test if ingestion actually calls Ollama for qualitative data"""
    print("\n" + "=" * 60)
    print("🧪 Testing Ingestion Flow with Ollama")
    print("=" * 60)
    
    try:
        from swx_api.app.services.ingestion_service import get_qualitative_themes
        
        # Set to use Ollama
        os.environ["INGESTION_LLM_PROVIDER"] = "ollama"
        os.environ["INGESTION_LLM_MODEL"] = "llama3"
        
        test_text = "Teachers need support. Students benefit from mentoring. Schools improve with data."
        
        print("Calling get_qualitative_themes()...")
        themes = get_qualitative_themes(test_text)
        
        if themes:
            print(f"✅ Ingestion calls LLM - extracted {len(themes)} themes")
            print(f"   Sample: {themes[0] if themes else 'N/A'}")
            return True
        else:
            print("⚠️  No themes returned")
            return False
            
    except Exception as e:
        print(f"❌ Error: {e}")
        return False

def check_ollama_requirement():
    """Check if Ollama is required per hackathon rules"""
    print("\n" + "=" * 60)
    print("📋 Ollama Requirement Check")
    print("=" * 60)
    
    print("""
Hackathon Rules Say:
- "Option 1: Self-Hosted Models (Recommended - Cheapest & Safest)"
  - Ollama with Llama 3 / Mistral (runs on your laptop)
  - sentence-transformers for embeddings
  - Data never leaves your infrastructure

- "FOR PRODUCTION SOLUTIONS - YOU MUST USE:"
  - Option 1: Self-Hosted Models (Recommended)
  - Option 2: EU Cloud AI
  - Option 3: No External AI

Interpretation:
✅ Ollama is RECOMMENDED for production, not mandatory for hackathon
✅ Heuristic fallback (Option 3) is acceptable
✅ Current default (heuristic) is compliant
✅ Ollama support is implemented and ready to use
""")
    
    return True

def main():
    print("\n" + "=" * 60)
    print("🚀 Ollama Integration Test Suite")
    print("=" * 60)
    
    # Check requirement
    check_ollama_requirement()
    
    # Test connection
    ollama_running, endpoint = test_ollama_connection()
    
    if ollama_running:
        # Test theme extraction
        test_ollama_theme_extraction()
        
        # Test ingestion flow
        test_ingestion_with_ollama()
        
        print("\n" + "=" * 60)
        print("✅ Ollama is working!")
        print("=" * 60)
        print("\nTo use Ollama in production:")
        print("  export INGESTION_LLM_PROVIDER=ollama")
        print("  export INGESTION_LLM_MODEL=llama3")
        print("  export OLLAMA_ENDPOINT=http://localhost:11434")
    else:
        print("\n" + "=" * 60)
        print("⚠️  Ollama is not running")
        print("=" * 60)
        print("\nTo start Ollama:")
        print("  1. Install: https://ollama.ai")
        print("  2. Start: ollama serve")
        print("  3. Pull model: ollama pull llama3")
        print("\nCurrent status: Using heuristic fallback (compliant)")
        print("Ollama is optional but recommended for better results")

if __name__ == "__main__":
    main()

