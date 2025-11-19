from __future__ import annotations

from fastapi import APIRouter, Query

from swx_api.app.services import response_utils, sample_data
from swx_api.core.config.settings import settings
from swx_api.app.config.settings import app_settings

router = APIRouter(prefix="/config", tags=["Config"])


@router.get("/")
async def get_config(format: str = Query("json")):
    payload = {
        "project": settings.PROJECT_NAME if hasattr(settings, "PROJECT_NAME") else "EduFabric",
        "version": app_settings.PROJECT_VERSION,
        "tone_supported": True,
        "sample_datasets": [dataset["name"] for dataset in sample_data.SAMPLE_DATASETS],
        "frontend_url": settings.FRONTEND_HOST,
        "backend_url": settings.BACKEND_HOST,
    }
    return response_utils.tone_or_json(payload, format)

