from .base import APIModel


class Recommendation(APIModel):
    fragrance_id: int
    name: str
    brand: str
    reason: str
