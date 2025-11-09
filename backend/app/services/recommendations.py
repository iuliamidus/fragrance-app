from typing import List

from app.schemas.recommendation import Recommendation

# NOTE: This is a placeholder similarity module. Replace it with the AI/embedding pipeline later.
def build_recommendations(user_profile: dict | None) -> List[Recommendation]:
    liked_notes = user_profile.get("liked_notes") if user_profile else []
    reason = "Matched on overlapping notes" if liked_notes else "Starter picks for new explorers"

    dummy_pool = [
        {"fragrance_id": 1, "name": "Velvet Bloom", "brand": "Atelier Scent"},
        {"fragrance_id": 2, "name": "Cedar Pulse", "brand": "Nordic Woods"},
        {"fragrance_id": 3, "name": "Solar Drift", "brand": "Lumen"},
    ]

    return [Recommendation(**item, reason=reason) for item in dummy_pool]
