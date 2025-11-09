from fastapi import APIRouter, HTTPException

from app.schemas.taste_profile import TasteProfileCreate, TasteProfileRead, TasteProfileUpdate
from app.schemas.user import UserRead, UserUpdate

router = APIRouter()

# Placeholder data store - replace with database calls later
_FAKE_USER = {
    "id": 1,
    "name": "Avery Explorer",
    "email": "avery@scentwise.app",
    "bio": "Hunting for cozy gourmands.",
    "profile_picture": None,
}

_FAKE_TASTE_PROFILE = {
    "id": 1,
    "liked_notes": ["amber", "vanilla"],
    "disliked_notes": ["aquatic"],
    "liked_fragrances": ["Velvet Bloom"],
    "disliked_fragrances": [],
}


@router.get("/{user_id}", response_model=UserRead)
async def get_user(user_id: int) -> UserRead:
    if user_id != _FAKE_USER["id"]:
        raise HTTPException(status_code=404, detail="User not found")
    return UserRead(**_FAKE_USER, taste_profile=TasteProfileRead(**_FAKE_TASTE_PROFILE))


@router.put("/{user_id}", response_model=UserRead)
async def update_user(user_id: int, payload: UserUpdate) -> UserRead:
    if user_id != _FAKE_USER["id"]:
        raise HTTPException(status_code=404, detail="User not found")
    _FAKE_USER.update(payload.model_dump(exclude_unset=True))
    return UserRead(**_FAKE_USER, taste_profile=TasteProfileRead(**_FAKE_TASTE_PROFILE))


@router.get("/{user_id}/taste-profile", response_model=TasteProfileRead)
async def get_taste_profile(user_id: int) -> TasteProfileRead:
    if user_id != _FAKE_USER["id"]:
        raise HTTPException(status_code=404, detail="User not found")
    return TasteProfileRead(**_FAKE_TASTE_PROFILE)


@router.put("/{user_id}/taste-profile", response_model=TasteProfileRead)
async def update_taste_profile(user_id: int, payload: TasteProfileUpdate) -> TasteProfileRead:
    if user_id != _FAKE_USER["id"]:
        raise HTTPException(status_code=404, detail="User not found")
    _FAKE_TASTE_PROFILE.update({k: v for k, v in payload.model_dump(exclude_unset=True).items() if v is not None})
    return TasteProfileRead(**_FAKE_TASTE_PROFILE)
