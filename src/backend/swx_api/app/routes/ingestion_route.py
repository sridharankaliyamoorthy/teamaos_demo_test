from __future__ import annotations

import shutil
from pathlib import Path
from typing import List

from fastapi import APIRouter, File, HTTPException, UploadFile
from fastapi.responses import JSONResponse

from swx_api.app.models.ingestion_models import (
    DatasetInfo,
    IngestionResponse,
    MetricsResponse,
    SummaryResponse,
)
from swx_api.app.services.ingestion_service import (
    SUPPORTED_EXTENSIONS,
    ingest_file,
    list_datasets,
    load_summary,
    gather_metrics,
    paths,
    timestamped_filename,
)

router = APIRouter(prefix="/ingestion", tags=["Ingestion"])


def save_upload(upload_file: UploadFile) -> Path:
    filename = Path(upload_file.filename or "uploaded")
    sanitized = filename.name.replace(" ", "_")
    stored_name = timestamped_filename(sanitized)
    stored_path = paths.raw_dir / stored_name

    with stored_path.open("wb") as buffer:
        shutil.copyfileobj(upload_file.file, buffer)

    return stored_path


@router.post("/ingest", response_model=IngestionResponse)
async def ingest_dataset(file: UploadFile = File(...)):
    suffix = Path(file.filename or "").suffix.lower()
    if suffix not in SUPPORTED_EXTENSIONS:
        raise HTTPException(status_code=400, detail=f"Unsupported file type: {suffix}")

    stored_path = save_upload(file)
    try:
        result = ingest_file(stored_path, file.filename or stored_path.name)
    except Exception as exc:
        stored_path.unlink(missing_ok=True)
        raise HTTPException(status_code=500, detail=str(exc)) from exc
    finally:
        file.file.close()

    return IngestionResponse.model_validate(result)


@router.get("/datasets", response_model=List[DatasetInfo])
async def get_datasets():
    datasets = list_datasets()
    return [DatasetInfo.model_validate(item) for item in datasets]


@router.get("/summaries/{dataset_name}", response_model=SummaryResponse)
async def get_summary(dataset_name: str, format: str = "json"):
    payload = load_summary(dataset_name)
    if not payload:
        raise HTTPException(status_code=404, detail="Summary not found")

    if format == "tone" and payload.get("tone"):
        return JSONResponse(content={"tone": payload["tone"]})

    return SummaryResponse.model_validate(payload)


@router.get("/metrics", response_model=MetricsResponse)
async def get_metrics():
    metrics = gather_metrics()
    return MetricsResponse.model_validate(metrics)

