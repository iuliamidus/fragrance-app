from __future__ import annotations

from typing import Iterable, List

from app.schemas.recommendation import Recommendation
from database.models import Fragrance, TasteProfile


def build_recommendations(taste_profile: TasteProfile | None, fragrances: Iterable[Fragrance]) -> List[Recommendation]:
    """Lightweight similarity ranker that scores fragrances by overlapping notes."""

    liked_notes = set(taste_profile.liked_notes) if taste_profile else set()
    scored: list[tuple[int, Fragrance]] = []

    for fragrance in fragrances:
        # Count overlapping notes as a naive similarity metric.
        overlap = len(liked_notes.intersection(set(fragrance.notes))) if liked_notes else 0
        scored.append((overlap, fragrance))

    scored.sort(key=lambda item: item[0], reverse=True)
    top = (fragrance for _, fragrance in scored[:10])

    recommendations: list[Recommendation] = []
    for fragrance in top:
        reason = (
            "Shares your liked notes"
            if liked_notes.intersection(fragrance.notes)
            else "Suggested starter pick while we learn your preferences"
        )
        recommendations.append(
            Recommendation(
                fragrance_id=fragrance.id,
                name=fragrance.name,
                brand=fragrance.brand,
                reason=reason,
            )
        )

    return recommendations
