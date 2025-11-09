from .base import APIModel


class FragranceBase(APIModel):
    name: str
    brand: str
    notes: list[str] = []
    accords: list[str] = []
    performance: str | None = None
    sillage: str | None = None
    season: str | None = None
    description: str | None = None
    images: list[str] = []
    price_range: str | None = None
    retailer_links: list[str] = []


class FragranceCreate(FragranceBase):
    pass


class FragranceRead(FragranceBase):
    id: int
