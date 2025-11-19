from __future__ import annotations

import logging
import os
from pathlib import Path
from typing import Tuple

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

# Minimal settings required by swx_api.core.config.Settings
os.environ.setdefault("PROJECT_NAME", "Test EduFabric API")
os.environ.setdefault("LOG_LEVEL", "warning")

from swx_api.app.routes import ingestion_route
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
def test_client(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Tuple[TestClient, TempIngestionPaths]:
    temp_paths = TempIngestionPaths(tmp_path)

    # Redirect ingestion service paths to the temp directory
    monkeypatch.setattr(ingestion_service, "paths", temp_paths, raising=False)
    monkeypatch.setattr(ingestion_route, "paths", temp_paths, raising=False)

    # Reconfigure logger handlers to point to the temporary log file
    for handler in list(ingestion_service.logger.handlers):
        ingestion_service.logger.removeHandler(handler)
    file_handler = logging.FileHandler(temp_paths.log_file, encoding="utf-8")
    formatter = logging.Formatter(
        "%(asctime)s - %(levelname)s - %(message)s", datefmt="%Y-%m-%d %H:%M:%S"
    )
    file_handler.setFormatter(formatter)
    ingestion_service.logger.addHandler(file_handler)

    app = FastAPI()
    app.include_router(ingestion_route.router)

    return TestClient(app), temp_paths


def test_quantitative_ingestion_flow(test_client: Tuple[TestClient, TempIngestionPaths]) -> None:
    client, temp_paths = test_client

    csv_content = "metric_a,metric_b,name\n10,100,School A\n20,120,School B\n30,140,School C\n"
    response = client.post(
        "/ingestion/ingest",
        files={"file": ("metrics.csv", csv_content, "text/csv")},
    )
    assert response.status_code == 200
    payload = response.json()

    assert payload["classification"] == "quantitative"
    assert payload["summary"]["classification"] == "quantitative"
    assert payload["summary"]["row_count"] == 3
    metrics = payload["summary"]["metrics"]
    assert "metric_a" in metrics
    assert pytest.approx(metrics["metric_a"]["mean"], rel=1e-3) == 20.0

    normalized_path = Path(payload["normalized_path"])
    assert normalized_path.exists()
    assert normalized_path.parent == temp_paths.normalized_dir

    datasets = client.get("/ingestion/datasets").json()
    dataset_names = [item["name"] for item in datasets]
    assert payload["summary"]["name"] in dataset_names

    summary_resp = client.get(f"/ingestion/summaries/{payload['summary']['name']}")
    assert summary_resp.status_code == 200
    summary_body = summary_resp.json()
    assert summary_body["summary"]["classification"] == "quantitative"

    tone_resp = client.get(f"/ingestion/summaries/{payload['summary']['name']}?format=tone")
    assert tone_resp.status_code == 200
    tone_payload = tone_resp.json()
    assert "tone" in tone_payload

    metrics_resp = client.get("/ingestion/metrics").json()
    assert metrics_resp["total_datasets"] == 1
    assert metrics_resp["quantitative_datasets"] == 1
    assert metrics_resp["qualitative_datasets"] == 0


def test_qualitative_ingestion_flow(test_client: Tuple[TestClient, TempIngestionPaths]) -> None:
    client, temp_paths = test_client

    markdown_content = """# Focus Group Notes

Mentoring increased collaboration across schools.
Teachers reported higher confidence.
Ongoing support is essential for sustainability.
"""
    response = client.post(
        "/ingestion/ingest",
        files={"file": ("notes.md", markdown_content, "text/markdown")},
    )
    assert response.status_code == 200
    payload = response.json()

    assert payload["classification"] == "qualitative"
    assert payload["summary"]["classification"] == "qualitative"
    assert isinstance(payload["summary"]["themes"], list)
    assert len(payload["summary"]["themes"]) > 0

    normalized_path = Path(payload["normalized_path"])
    assert normalized_path.exists()
    assert normalized_path.parent == temp_paths.normalized_dir

    metrics_resp = client.get("/ingestion/metrics").json()
    assert metrics_resp["total_datasets"] == 1
    assert metrics_resp["quantitative_datasets"] == 0
    assert metrics_resp["qualitative_datasets"] == 1

