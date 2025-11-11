from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.deps.database import get_db
from app.schemas.store import StoreRead
from database.models import Store

router = APIRouter()


@router.get("/retailers/{fragrance_id}", response_model=list[StoreRead])
async def get_retailers(fragrance_id: int, session: AsyncSession = Depends(get_db)) -> list[Store]:
    result = await session.scalars(select(Store).where(Store.fragrance_id == fragrance_id))
    return result.all()
