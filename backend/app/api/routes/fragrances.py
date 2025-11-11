from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.deps.database import get_db
from app.schemas.fragrance import FragranceCreate, FragranceRead
from database.models import Fragrance

router = APIRouter()


@router.get("/fragrances", response_model=list[FragranceRead])
async def list_fragrances(session: AsyncSession = Depends(get_db)) -> list[Fragrance]:
    result = await session.scalars(select(Fragrance))
    return result.all()


@router.get("/fragrance/{fragrance_id}", response_model=FragranceRead)
async def get_fragrance(fragrance_id: int, session: AsyncSession = Depends(get_db)) -> Fragrance:
    fragrance = await session.get(Fragrance, fragrance_id)
    if not fragrance:
        raise HTTPException(status_code=404, detail="Fragrance not found")
    return fragrance


@router.post("/fragrance/new", response_model=FragranceRead, status_code=status.HTTP_201_CREATED)
async def create_fragrance(payload: FragranceCreate, session: AsyncSession = Depends(get_db)) -> Fragrance:
    fragrance = Fragrance(**payload.model_dump())
    session.add(fragrance)
    await session.commit()
    await session.refresh(fragrance)
    return fragrance
