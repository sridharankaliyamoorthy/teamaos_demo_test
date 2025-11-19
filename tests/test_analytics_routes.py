from __future__ import annotations

import logging
import os
from pathlib import Path
from typing import Tuple

os.environ.setdefault("PROJECT_NAME", "Test EduFabric API")
os.environ.setdefault("LOG_LEVEL", "warning")
os.environ.setdefault("INGESTION_LLM_PROVIDER", "heuristic")

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from swx_api.app.routes import analytics_route, schools_route
from swx_api.app.services import ingestion_service


class TempIngestionPaths:
    def __init__(self, base: Path) -> None:
        self.data_dir = base
        self.raw_dir = base / "raw"
        self.normalized_dir = base / "normalized"
        self.summary_dir = base / "summaries"
        self.logs_dir = base / "logs"
        self.analytics_dir = base / "analytics"
        self.analytics_metrics_dir = self.analytics_dir / "metrics"
        self.analytics_themes_dir = self.analytics_dir / "themes"

        for directory in (
            self.data_dir,
            self.raw_dir,
            self.normalized_dir,
            self.summary_dir,
            self.logs_dir,
            self.analytics_dir,
            self.analytics_metrics_dir,
            self.analytics_themes_dir,
        ):
            directory.mkdir(parents=True, exist_ok=True)

        self.log_file = self.logs_dir / "ingest.log"


@pytest.fixture()
def analytics_client(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Tuple[TestClient, TempIngestionPaths]:
    temp_paths = TempIngestionPaths(tmp_path)

    monkeypatch.setattr(ingestion_service, "paths", temp_paths, raising=False)

    for handler in list(ingestion_service.logger.handlers):
        ingestion_service.logger.removeHandler(handler)
    file_handler = logging.FileHandler(temp_paths.log_file, encoding="utf-8")
    formatter = logging.Formatter("%(asctime)s - %(levelname)s - %(message)s")
    file_handler.setFormatter(formatter)
    ingestion_service.logger.addHandler(file_handler)

    app = FastAPI()
    app.include_router(analytics_route.router)
    app.include_router(schools_route.router)

    client = TestClient(app)
    return client, temp_paths


def _write_sample_datasets(paths: TempIngestionPaths) -> None:
    csv_content = """name,region,teacher_satisfaction,math_score,students
School A,Region 1,4.5,88,320
School B,Region 1,3.8,75,280
School C,Region 2,4.2,90,150
"""
    (paths.normalized_dir / "schools.csv").write_text(csv_content, encoding="utf-8")

    text_content = """Teachers emphasized collaboration and mentorship.
Participants highlighted the need for continued support.
Communities reported higher satisfaction and engagement."""
    (paths.normalized_dir / "focus_notes.txt").write_text(text_content, encoding="utf-8")


def test_analytics_summary_and_trends(analytics_client: Tuple[TestClient, TempIngestionPaths]) -> None:
    client, paths = analytics_client
    _write_sample_datasets(paths)

    summary = client.get("/analytics/summary").json()
    assert "metrics" in summary
    assert "teacher_satisfaction" in summary["metrics"]

    trends = client.get("/analytics/trends", params={"metric": "teacher_satisfaction"}).json()
    assert trends["metric"] == "teacher_satisfaction"
    assert trends["results"]

    themes = client.get("/analytics/themes").json()
    assert themes["themes"]
    assert themes["themes"][0]["dataset"] == "focus_notes"

    tone_response = client.get("/analytics/summary", params={"format": "tone"})
    assert tone_response.status_code == 200
    assert isinstance(tone_response.text, str) and tone_response.text.strip()


def test_schools_search_and_compare(analytics_client: Tuple[TestClient, TempIngestionPaths]) -> None:
    client, paths = analytics_client
    _write_sample_datasets(paths)

    search = client.get("/schools/search", params={"query": "Region 1"}).json()
    assert search["results"]
    assert search["results"][0]["region"] == "Region 1"

    compare = client.get("/schools/compare", params={"names": "School A,School C"}).json()
    assert "School A" in compare["comparisons"]
    assert "students" in compare["comparisons"]["School A"]

    tone = client.get("/schools/search", params={"query": "School", "format": "tone"})
    assert tone.status_code == 200
    assert tone.text.strip()

