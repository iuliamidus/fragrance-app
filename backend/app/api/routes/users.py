from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.deps.database import get_db
from app.schemas.taste_profile import TasteProfileRead, TasteProfileUpdate
from app.schemas.user import UserRead, UserUpdate
from database.models import TasteProfile, User

router = APIRouter()


async def _fetch_user(session: AsyncSession, user_id: int) -> User | None:
    stmt = select(User).options(selectinload(User.taste_profile)).where(User.id == user_id)
    return await session.scalar(stmt)


@router.get("/{user_id}", response_model=UserRead)
async def get_user(user_id: int, session: AsyncSession = Depends(get_db)) -> User:
    user = await _fetch_user(session, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user


@router.put("/{user_id}", response_model=UserRead)
async def update_user(user_id: int, payload: UserUpdate, session: AsyncSession = Depends(get_db)) -> User:
    user = await _fetch_user(session, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(user, field, value)

    await session.commit()
    await session.refresh(user)
    return user


@router.get("/{user_id}/taste-profile", response_model=TasteProfileRead)
async def get_taste_profile(user_id: int, session: AsyncSession = Depends(get_db)) -> TasteProfile:
    user = await _fetch_user(session, user_id)
    if not user or not user.taste_profile:
        raise HTTPException(status_code=404, detail="Taste profile not found")
    return user.taste_profile


@router.put("/{user_id}/taste-profile", response_model=TasteProfileRead)
async def update_taste_profile(
    user_id: int, payload: TasteProfileUpdate, session: AsyncSession = Depends(get_db)
) -> TasteProfile:
    user = await _fetch_user(session, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    data = payload.model_dump(exclude_unset=True, exclude_none=True)
    if user.taste_profile:
        for field, value in data.items():
            setattr(user.taste_profile, field, value)
    else:
        taste_profile = TasteProfile(**data)
        user.taste_profile = taste_profile
        session.add(taste_profile)

    await session.commit()
    await session.refresh(user.taste_profile)
    return user.taste_profile
