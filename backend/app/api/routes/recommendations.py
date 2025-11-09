from fastapi import APIRouter, HTTPException

from app.schemas.recommendation import Recommendation
from app.services.recommendations import build_recommendations

router = APIRouter()


@router.get("/{user_id}", response_model=list[Recommendation])
async def get_recommendations(user_id: int) -> list[Recommendation]:
    # TODO: Replace with DB lookup for the user profile. For now we only support ID=1 to signal wiring.
    if user_id != 1:
        raise HTTPException(status_code=404, detail="User profile not found")
    fake_profile = {"liked_notes": ["amber", "vanilla"]}
    return build_recommendations(fake_profile)
