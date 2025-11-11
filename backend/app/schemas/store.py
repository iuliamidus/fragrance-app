from app.schemas.base import APIModel


class StoreRead(APIModel):
    id: int
    fragrance_id: int
    name: str
    address: str | None = None
    country: str | None = None
    supported_brands: list[str] = []
