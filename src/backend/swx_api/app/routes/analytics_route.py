from __future__ import annotations

from pathlib import Path

from fastapi import APIRouter, HTTPException, Query

from swx_api.app.services import analytics_service, nlp_service, response_utils

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/summary")
async def analytics_summary(format: str = Query("json")):
    payload = analytics_service.get_combined_metrics()
    return response_utils.tone_or_json(payload, format)


@router.get("/trends")
async def analytics_trends(
    metric: str = Query(..., description="Metric/column name to track across regions"),
    format: str = Query("json"),
):
    if not metric:
        raise HTTPException(status_code=400, detail="metric parameter is required")
    payload = analytics_service.get_metric_trend(metric)
    return response_utils.tone_or_json(payload, format)


@router.get("/themes")
async def analytics_themes(format: str = Query("json")):
    payload = {"themes": nlp_service.get_all_themes()}
    return response_utils.tone_or_json(payload, format)


@router.get("/cost-benefit")
async def analytics_cost_benefit(
    intervention: str = Query(..., description="Intervention name (e.g., 'teacher_training', 'mentoring')"),
    metric: str = Query(..., description="Outcome metric to measure (e.g., 'student_satisfaction', 'test_scores')"),
    cost: float = Query(None, description="Optional cost per participant (CZK)"),
    format: str = Query("json"),
):
    """Calculate cost-benefit analysis for an intervention."""
    if not intervention or not metric:
        raise HTTPException(status_code=400, detail="intervention and metric parameters are required")
    payload = analytics_service.calculate_cost_benefit(intervention, metric, cost)
    return response_utils.tone_or_json(payload, format)


@router.get("/regions")
async def analytics_regions(format: str = Query("json")):
    """Get all unique regions across all datasets for multi-level filtering."""
    from swx_api.app.services import ingestion_service
    
    all_regions = set()
    for dataset in ingestion_service.list_datasets():
        summary_path = Path(dataset.get("summary_path", ""))
        if summary_path.exists():
            import json
            with summary_path.open("r", encoding="utf-8") as fp:
                summary_data = json.load(fp)
                summary = summary_data.get("summary", {})
                regions = summary.get("regions")
                if regions:
                    all_regions.update(regions)
    
    payload = {
        "regions": sorted(list(all_regions)),
        "count": len(all_regions),
    }
    return response_utils.tone_or_json(payload, format)

