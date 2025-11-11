from fastapi import APIRouter, Depends, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.deps.database import get_db
from app.schemas.review import ReviewCreate, ReviewRead
from database.models import Review

router = APIRouter()


@router.get("/reviews/{fragrance_id}", response_model=list[ReviewRead])
async def get_reviews(fragrance_id: int, session: AsyncSession = Depends(get_db)) -> list[Review]:
    result = await session.scalars(select(Review).where(Review.fragrance_id == fragrance_id))
    return result.all()


@router.post("/review/new", response_model=ReviewRead, status_code=status.HTTP_201_CREATED)
async def add_review(payload: ReviewCreate, session: AsyncSession = Depends(get_db)) -> Review:
    review = Review(**payload.model_dump())
    session.add(review)
    await session.commit()
    await session.refresh(review)
    return review
