from __future__ import annotations

from pathlib import Path
from typing import Tuple

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from swx_api.app.routes import analytics_route, ingestion_route, schools_route
from swx_api.app.services import ingestion_service

DATA_SAMPLE = Path("/home/user001/Downloads/Data samples/ZV Otevirame dvere kolegialni podpore_běh 1_12 2023 (Odpovědi).xlsx")


TEXT_SAMPLE = Path("/home/user001/Downloads/Data samples/1_Pav_2025_06_PedLidr_Ucastnici1Beh_PREPIS.md")


def _create_temp_paths(tmp_path: Path) -> ingestion_service.IngestionPaths:
    temp_paths = ingestion_service.IngestionPaths.__new__(ingestion_service.IngestionPaths)  # type: ignore
    temp_paths.data_dir = tmp_path
    temp_paths.raw_dir = tmp_path / "raw"
    temp_paths.normalized_dir = tmp_path / "normalized"
    temp_paths.summary_dir = tmp_path / "summaries"
    temp_paths.logs_dir = tmp_path / "logs"
    temp_paths.analytics_dir = tmp_path / "analytics"
    temp_paths.analytics_metrics_dir = temp_paths.analytics_dir / "metrics"
    temp_paths.analytics_themes_dir = temp_paths.analytics_dir / "themes"
    for directory in (
        temp_paths.raw_dir,
        temp_paths.normalized_dir,
        temp_paths.summary_dir,
        temp_paths.logs_dir,
        temp_paths.analytics_metrics_dir,
        temp_paths.analytics_themes_dir,
    ):
        directory.mkdir(parents=True, exist_ok=True)
    temp_paths.log_file = temp_paths.logs_dir / "ingest.log"
    return temp_paths


def _build_client(temp_paths: ingestion_service.IngestionPaths, monkeypatch: pytest.MonkeyPatch) -> TestClient:
    monkeypatch.setattr(ingestion_service, "paths", temp_paths, raising=False)
    monkeypatch.setattr(ingestion_route, "paths", temp_paths, raising=False)

    app = FastAPI()
    app.include_router(ingestion_route.router)
    app.include_router(analytics_route.router)
    app.include_router(schools_route.router)
    return TestClient(app)


@pytest.mark.skipif(not DATA_SAMPLE.exists(), reason="Sample spreadsheet not available on this machine.")
def test_ingest_sample_spreadsheet(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    """
    Full-stack smoke test that ingests the provided DigiEduHack spreadsheet,
    then asserts analytics endpoints return non-empty sample/real metrics.
    """

    # Redirect data directories into a disposable temp folder.
    temp_paths = _create_temp_paths(tmp_path)
    client = _build_client(temp_paths, monkeypatch)

    with DATA_SAMPLE.open("rb") as fp:
        response = client.post(
            "/ingestion/ingest",
            files={"file": (DATA_SAMPLE.name, fp, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")},
        )
    assert response.status_code == 200, response.text
    payload = response.json()
    assert payload["classification"] in {"quantitative", "qualitative"}
    assert Path(payload["normalized_path"]).exists()

    summary = client.get("/analytics/summary").json()
    assert summary["datasets"], "Summary should include the ingested dataset"
    assert summary["metrics"], "Summary should expose metric dictionary"

    trends = client.get("/analytics/trends", params={"metric": "teacher_satisfaction"}).json()
    assert "metric" in trends and "results" in trends

    # Schools APIs should return fallback data even if the spreadsheet lacks school-level rows.
    search = client.get("/schools/search", params={"query": "Praha"}).json()
    assert search["results"], "School search should return demo or real results"

    compare = client.get("/schools/compare", params={"names": "ZŠ Vltava,Gymnázium Karlín"}).json()
    assert compare["comparisons"], "School comparison should provide metric dictionary"


@pytest.mark.skipif(not TEXT_SAMPLE.exists(), reason="Sample transcript not available on this machine.")
def test_ingest_sample_transcript(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    """
    Ingest the provided Markdown transcript and validate qualitative theme extraction.
    """

    temp_paths = _create_temp_paths(tmp_path)
    client = _build_client(temp_paths, monkeypatch)

    with TEXT_SAMPLE.open("rb") as fp:
        response = client.post(
            "/ingestion/ingest",
            files={"file": (TEXT_SAMPLE.name, fp, "text/markdown")},
        )
    assert response.status_code == 200, response.text
    payload = response.json()
    assert payload["classification"] == "qualitative"
    assert Path(payload["normalized_path"]).exists()

    themes = client.get("/analytics/themes").json()
    assert themes["themes"], "Qualitative themes should be returned"
    first_dataset = themes["themes"][0]
    assert "themes" in first_dataset and len(first_dataset["themes"]) > 0

