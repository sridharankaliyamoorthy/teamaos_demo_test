import uuid
from fastapi import APIRouter, Request, Depends, Query
from swx_api.core.database.db import SessionDep
from swx_api.core.security.dependencies import CurrentUser
from swx_api.app.controllers.api_logs_controller import ApiLogsController
from swx_api.app.models.api_logs import ApiLogsPublic
from swx_api.core.models.common import PaginatedResponse

router = APIRouter(prefix="/user/api_logs")


@router.get(
    "/",
    response_model=PaginatedResponse[ApiLogsPublic],
    summary="List my API logs",
    description="Returns logs for API keys owned by the authenticated user.",
    operation_id="get_my_api_logs",
)
def get_my_logs(
        request: Request,
        db: SessionDep,
        current_user: CurrentUser,
        skip: int = Query(0, description="Pagination offset."),
        limit: int = Query(100, description="Pagination limit."),
):
    return ApiLogsController.retrieve_logs_for_user(request, db, current_user.id, skip, limit)


@router.get(
    "/{id}",
    response_model=ApiLogsPublic,
    summary="Get my API log by ID",
    description="Return a single log entry if it belongs to one of your API keys.",
    operation_id="get_my_log_by_id",
)
def get_my_log_by_id(
        request: Request,
        id: uuid.UUID,
        db: SessionDep,
        current_user: CurrentUser,
):
    return ApiLogsController.retrieve_log_for_user_by_id(request, db, id, current_user.id)


@router.get(
    "/stats",
    summary="My API usage summary",
    description="Returns summary of API usage: total calls, first call, and last call timestamps.",
    operation_id="get_my_api_usage_stats",
)
def get_my_stats(
        db: SessionDep,
        current_user: CurrentUser,
):
    return ApiLogsController.get_user_usage_summary(db, current_user.id)
