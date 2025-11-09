from fastapi import APIRouter, HTTPException, status

from app.schemas.fragrance import FragranceCreate, FragranceRead

router = APIRouter()

_FAKE_FRAGRANCES = [
    {
        "id": 1,
        "name": "Velvet Bloom",
        "brand": "Atelier Scent",
        "notes": ["rose", "vanilla"],
        "accords": ["floral", "gourmand"],
        "performance": "8h",
        "sillage": "Moderate",
        "season": "Spring",
        "description": "A plush floral with creamy undertones.",
        "images": [],
        "price_range": "$$$",
        "retailer_links": ["https://shop.scentwise.app/velvet-bloom"],
    },
    {
        "id": 2,
        "name": "Cedar Pulse",
        "brand": "Nordic Woods",
        "notes": ["cedar", "amber"],
        "accords": ["woody", "spicy"],
        "performance": "10h",
        "sillage": "Strong",
        "season": "Fall",
        "description": "Wood-forward comfort scent.",
        "images": [],
        "price_range": "$$",
        "retailer_links": ["https://shop.scentwise.app/cedar-pulse"],
    },
]


@router.get("/fragrances", response_model=list[FragranceRead])
async def list_fragrances() -> list[FragranceRead]:
    return [FragranceRead(**item) for item in _FAKE_FRAGRANCES]


@router.get("/fragrance/{fragrance_id}", response_model=FragranceRead)
async def get_fragrance(fragrance_id: int) -> FragranceRead:
    fragrance = next((item for item in _FAKE_FRAGRANCES if item["id"] == fragrance_id), None)
    if not fragrance:
        raise HTTPException(status_code=404, detail="Fragrance not found")
    return FragranceRead(**fragrance)


@router.post("/fragrance/new", response_model=FragranceRead, status_code=status.HTTP_201_CREATED)
async def create_fragrance(payload: FragranceCreate) -> FragranceRead:
    new_id = len(_FAKE_FRAGRANCES) + 1
    record = payload.model_dump()
    record.update({"id": new_id})
    _FAKE_FRAGRANCES.append(record)
    return FragranceRead(**record)
