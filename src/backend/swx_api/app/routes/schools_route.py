from __future__ import annotations

from typing import List

from fastapi import APIRouter, HTTPException, Query

from swx_api.app.services import response_utils, schools_service

router = APIRouter(prefix="/schools", tags=["Schools"])


@router.get("/search")
async def search_schools(
    query: str = Query(..., description="Name, district, or region query"),
    format: str = Query("json"),
):
    if not query:
        raise HTTPException(status_code=400, detail="query parameter is required")
    payload = {"results": schools_service.search_schools(query)}
    return response_utils.tone_or_json(payload, format)


@router.get("/compare")
async def compare_schools(
    names: str = Query(..., description="Comma-separated school names"),
    format: str = Query("json"),
):
    parsed: List[str] = [name.strip() for name in names.split(",") if name.strip()]
    if not parsed:
        raise HTTPException(status_code=400, detail="names parameter must contain at least one school")

    comparisons = schools_service.compare_schools(parsed)
    if not comparisons:
        raise HTTPException(status_code=404, detail="No matching schools found")
    payload = {"comparisons": comparisons}
    return response_utils.tone_or_json(payload, format)

