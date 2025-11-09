from fastapi import APIRouter

router = APIRouter()

_SAMPLE_RETAILERS = {
    1: [
        {"name": "Scent Bar LA", "address": "7405 Beverly Blvd, Los Angeles", "country": "USA", "links": ["https://scentbar.com"]},
        {"name": "Lucky Scent", "address": "Online", "country": "USA", "links": ["https://luckyscent.com"]},
        {"name": "Bloom Perfumery", "address": "London", "country": "UK", "links": ["https://bloomperfume.co.uk"]},
    ]
}


@router.get("/retailers/{fragrance_id}")
async def get_retailers(fragrance_id: int):
    # TODO: convert to real Store entities joined to Fragrance
    return _SAMPLE_RETAILERS.get(fragrance_id, [])
