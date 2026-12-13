from fastapi import APIRouter, Response

from dependencies import CurrentUser
from schemas import UserResponse

router = APIRouter(prefix="/profile", tags=["Profile"])


@router.get("/me", response_model=UserResponse)
def get_profile(user: CurrentUser, response: Response):
    response.headers["Cache-Control"] = "no-store"
    return user
