from datetime import datetime

from fastapi import APIRouter, HTTPException, status

from app.schemas.review import ReviewCreate, ReviewRead

router = APIRouter()

_FAKE_REVIEWS = [
    {
        "id": 1,
        "user_id": 1,
        "fragrance_id": 1,
        "rating": 9,
        "review_text": "Comforting rose vanilla with great projection.",
        "created_at": datetime.utcnow(),
    }
]


@router.get("/reviews/{fragrance_id}", response_model=list[ReviewRead])
async def get_reviews(fragrance_id: int) -> list[ReviewRead]:
    reviews = [item for item in _FAKE_REVIEWS if item["fragrance_id"] == fragrance_id]
    if not reviews:
        return []
    return [ReviewRead(**item) for item in reviews]


@router.post("/review/new", response_model=ReviewRead, status_code=status.HTTP_201_CREATED)
async def add_review(payload: ReviewCreate) -> ReviewRead:
    new_id = len(_FAKE_REVIEWS) + 1
    review = payload.model_dump()
    review.update({"id": new_id, "created_at": datetime.utcnow()})
    _FAKE_REVIEWS.append(review)
    return ReviewRead(**review)
