from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.deps.database import get_db
from app.schemas.recommendation import Recommendation
from app.services.recommendations import build_recommendations
from database.models import Fragrance, User

router = APIRouter()


@router.get("/{user_id}", response_model=list[Recommendation])
async def get_recommendations(user_id: int, session: AsyncSession = Depends(get_db)) -> list[Recommendation]:
    user_stmt = select(User).options(selectinload(User.taste_profile)).where(User.id == user_id)
    user = await session.scalar(user_stmt)
    if not user:
        raise HTTPException(status_code=404, detail="User profile not found")

    catalog = await session.scalars(select(Fragrance))
    return build_recommendations(user.taste_profile, catalog.all())
