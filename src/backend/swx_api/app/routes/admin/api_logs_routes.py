import uuid
from fastapi import APIRouter, Request, Depends, Query
from swx_api.core.database.db import SessionDep
from swx_api.core.security.dependencies import AdminUser
from swx_api.app.controllers.api_logs_controller import ApiLogsController
from swx_api.app.models.api_logs import ApiLogsCreate, ApiLogsUpdate, ApiLogsPublic
from swx_api.core.models.common import PaginatedResponse

router = APIRouter(prefix="/admin/api_logs")


@router.get(
    "/",
    response_model=PaginatedResponse[ApiLogsPublic],
    summary="Get all API logs (Admin)",
    description="Retrieve all API logs across all users (admin only).",
    operation_id="get_all_api_logs",
)
def get_all_logs(
        request: Request,
        db: SessionDep,
        current_user: AdminUser,
        skip: int = Query(0, description="Number of records to skip."),
        limit: int = Query(100, description="Maximum number of records to return."),
):
    return ApiLogsController.retrieve_all_api_logs_resources(request, db, skip, limit)


@router.get(
    "/{id}",
    response_model=ApiLogsPublic,
    summary="Get API log by ID (Admin)",
    description="Retrieve a single API log entry by its ID (admin only).",
    operation_id="get_api_log_by_id",
)
def get_log_by_id(
        request: Request,
        id: uuid.UUID,
        db: SessionDep,
        current_user: AdminUser,
):
    return ApiLogsController.retrieve_api_logs_by_id(request, id, db)


@router.post(
    "/",
    response_model=ApiLogsPublic,
    status_code=201,
    summary="Create API log (Admin)",
    description="Create a new API log entry (admin or internal use).",
    operation_id="create_api_log",
)
def create_log(
        request: Request,
        data: ApiLogsCreate,
        db: SessionDep,
        current_user: AdminUser,
):
    return ApiLogsController.create_new_api_logs(request, data, db)


@router.put(
    "/{id}",
    response_model=ApiLogsPublic,
    summary="Update API log (Admin)",
    description="Update an existing API log by its ID.",
    operation_id="update_api_log",
)
def update_log(
        request: Request,
        id: uuid.UUID,
        data: ApiLogsUpdate,
        db: SessionDep,
        current_user: AdminUser,
):
    return ApiLogsController.update_existing_api_logs(request, id, data, db)


@router.delete(
    "/{id}",
    status_code=204,
    summary="Delete API log (Admin)",
    description="Delete an existing API log record by ID.",
    operation_id="delete_api_log",
)
def delete_log(
        request: Request,
        id: uuid.UUID,
        db: SessionDep,
        current_user: AdminUser,
):
    return ApiLogsController.delete_existing_api_logs(request, id, db)
