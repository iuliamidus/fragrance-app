from typing import AsyncGenerator
from pathlib import Path
import sys

from sqlalchemy.ext.asyncio import AsyncSession

# Ensure repository root is on sys.path so the shared `database` package resolves.
# deps/ -> app/ -> backend/ -> repo root
ROOT = Path(__file__).resolve().parents[3]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from database.session import get_session


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async for session in get_session():
        yield session
