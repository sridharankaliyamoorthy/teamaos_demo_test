# routes/user/api_keys.py

import uuid
from fastapi import APIRouter, Request, Depends, Query
from swx_api.core.database.db import SessionDep
from swx_api.core.security.dependencies import CurrentUser
from swx_api.app.controllers.api_keys_controller import ApiKeysController
from swx_api.app.models.api_keys import (
    ApiKeysCreate,
    ApiKeysUpdate,
    ApiKeysRead,
    ApiKeysReadWithKey,
)
from swx_api.core.models.common import PaginatedResponse

router = APIRouter(prefix="/user/api_keys")


@router.get(
    "/",
    response_model=PaginatedResponse[ApiKeysRead],
    summary="List My API Keys",
    description="Retrieve all API keys owned by the currently authenticated user.",
    operation_id="list_my_api_keys",
)
def list_my_api_keys(
        request: Request,
        db: SessionDep,
        current_user: CurrentUser,
        skip: int = Query(0),
        limit: int = Query(100),
):
    return ApiKeysController.list_api_keys_for_user(request, db, current_user, skip, limit)


@router.get(
    "/validate",
    response_model=ApiKeysRead,
    summary="Validate My API Key",
    description="Validate the API key passed in the X-API-Key header.",
    operation_id="validate_my_api_key",
)
def validate_my_api_key(
        api_key: ApiKeysRead = Depends(ApiKeysController.get_valid_api_key),
):
    return api_key


@router.post(
    "/",
    response_model=ApiKeysReadWithKey,
    status_code=201,
    summary="Create New API Key",
    description="Create a new API key for the current user. Only one active key is allowed.",
    operation_id="create_my_api_key",
)
def create_my_api_key(
        request: Request,
        data: ApiKeysCreate,
        db: SessionDep,
        current_user: CurrentUser,
):
    data.user_id = current_user.id
    return ApiKeysController.create_api_key(request, data, db)


@router.delete(
    "/{id}",
    status_code=204,
    summary="Revoke My API Key",
    description="Revoke (soft delete) one of your API keys by ID.",
    operation_id="revoke_my_api_key",
)
def revoke_my_api_key(
        request: Request,
        id: uuid.UUID,
        db: SessionDep,
        current_user: CurrentUser,
):
    ApiKeysController.delete_api_key(request, id, db,current_user)
