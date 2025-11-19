# routes/admin/api_keys.py

import uuid
from fastapi import APIRouter, Request, Depends, Query
from swx_api.core.database.db import SessionDep
from swx_api.core.security.dependencies import AdminUser
from swx_api.app.controllers.api_keys_controller import ApiKeysController
from swx_api.app.models.api_keys import ApiKeysUpdate, ApiKeysRead
from swx_api.core.models.common import PaginatedResponse

router = APIRouter(prefix="/admin/api_keys")


@router.get(
    "/",
    response_model=PaginatedResponse[ApiKeysRead],
    summary="List All API Keys",
    description="Admin-only: Retrieve all API keys in the system with pagination.",
    operation_id="admin_list_all_api_keys",
)
def admin_list_api_keys(
        request: Request,
        db: SessionDep,
        current_user: AdminUser,
        skip: int = Query(0),
        limit: int = Query(100),
):
    return ApiKeysController.list_api_keys(request, db, skip=skip, limit=limit)


@router.get(
    "/{id}",
    response_model=ApiKeysRead,
    summary="Get API Key by ID",
    description="Admin-only: Retrieve a single API key by UUID.",
    operation_id="admin_get_api_key_by_id",
)
def admin_get_api_key_by_id(
        request: Request,
        id: uuid.UUID,
        db: SessionDep,
        current_user: AdminUser,
):
    return ApiKeysController.get_api_key_by_id(request, id, db)


@router.put(
    "/{id}",
    response_model=ApiKeysRead,
    summary="Update API Key",
    description="Admin-only: Update an API key record by UUID.",
    operation_id="admin_update_api_key",
)
def admin_update_api_key(
        request: Request,
        id: uuid.UUID,
        data: ApiKeysUpdate,
        db: SessionDep,
        current_user: AdminUser,
):
    return ApiKeysController.update_api_key(request, id, data, db)
