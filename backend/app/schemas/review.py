from datetime import datetime

from .base import APIModel


class ReviewBase(APIModel):
    rating: int
    review_text: str


class ReviewCreate(ReviewBase):
    user_id: int
    fragrance_id: int


class ReviewRead(ReviewBase):
    id: int
    user_id: int
    fragrance_id: int
    created_at: datetime
