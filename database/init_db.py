from __future__ import annotations

"""Seed script to bootstrap the local Postgres database with demo data."""

import asyncio
from datetime import datetime

from sqlalchemy import select

from database.models import Base, Fragrance, Review, Store, TasteProfile, User
from database.session import AsyncSessionLocal, engine


FRAGRANCE_FIXTURES = [
    {
        "name": "Velvet Bloom",
        "brand": "Atelier Scent",
        "notes": ["rose", "vanilla", "musk"],
        "accords": ["floral", "powdery"],
        "performance": "8h",
        "sillage": "Moderate",
        "season": "Spring",
        "description": "Plush florals enveloped in lightweight musks.",
        "images": [],
        "price_range": "$$$",
        "retailer_links": ["https://shop.scentwise.app/velvet-bloom"],
    },
    {
        "name": "Cedar Pulse",
        "brand": "Nordic Woods",
        "notes": ["cedar", "amber", "labdanum"],
        "accords": ["woody", "warm"],
        "performance": "10h",
        "sillage": "Strong",
        "season": "Fall",
        "description": "Wood-forward comfort scent for crisp evenings.",
        "images": [],
        "price_range": "$$",
        "retailer_links": ["https://shop.scentwise.app/cedar-pulse"],
    },
    {
        "name": "Solar Drift",
        "brand": "Lumen",
        "notes": ["citrus", "musks", "amber"],
        "accords": ["fresh", "citrus"],
        "performance": "6h",
        "sillage": "Soft",
        "season": "Summer",
        "description": "Sun-warmed citrus wrapped in clean musks.",
        "images": [],
        "price_range": "$$",
        "retailer_links": ["https://shop.scentwise.app/solar-drift"],
    },
    {
        "name": "Mist Lab",
        "brand": "Urban Botanica",
        "notes": ["green", "musk", "iris"],
        "accords": ["green", "soft"],
        "performance": "7h",
        "sillage": "Moderate",
        "season": "All",
        "description": "Modern lab musk with dewy greens.",
        "images": [],
        "price_range": "$$$",
        "retailer_links": ["https://shop.scentwise.app/mist-lab"],
    },
]

STORE_FIXTURES = {
    "Velvet Bloom": [
        {"name": "Scent Bar LA", "address": "7405 Beverly Blvd, Los Angeles", "country": "USA"},
        {"name": "Lucky Scent", "address": "Online", "country": "USA"},
    ],
    "Cedar Pulse": [
        {"name": "Bloom Perfumery", "address": "London", "country": "UK"},
        {"name": "Nordic Collective", "address": "Stockholm", "country": "Sweden"},
    ],
}


async def seed() -> None:
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as session:
        seed_user: User | None = None
        has_user = await session.scalar(select(User.id).limit(1))
        if not has_user:
            taste = TasteProfile(
                liked_notes=["amber", "vanilla"],
                disliked_notes=["aquatic"],
                liked_fragrances=["Velvet Bloom"],
                disliked_fragrances=[],
            )
            user = User(
                name="Avery Explorer",
                email="avery@scentwise.app",
                password_hash="demo-hash",
                bio="Hunting for cozy gourmands.",
                profile_picture=None,
                created_at=datetime.utcnow(),
                taste_profile=taste,
            )
            session.add(user)
            await session.flush()
            seed_user = user
        else:
            seed_user = await session.scalar(select(User).limit(1))

        has_fragrances = await session.scalar(select(Fragrance.id).limit(1))
        if not has_fragrances:
            fragrance_objects: list[Fragrance] = []
            for data in FRAGRANCE_FIXTURES:
                fragrance = Fragrance(**data)
                session.add(fragrance)
                fragrance_objects.append(fragrance)

            # Attach store fixtures and sample reviews after fragrances exist.
            await session.flush()

            for fragrance in fragrance_objects:
                stores = STORE_FIXTURES.get(fragrance.name, [])
                for store in stores:
                    session.add(
                        Store(
                            fragrance_id=fragrance.id,
                            name=store["name"],
                            address=store.get("address"),
                            country=store.get("country"),
                            supported_brands=[fragrance.brand],
                        )
                    )

                if seed_user:
                    session.add(
                        Review(
                            user_id=seed_user.id,
                            fragrance_id=fragrance.id,
                            rating=8,
                            review_text=f"Quick thoughts on {fragrance.name}.",
                        )
                    )

        await session.commit()

    print("Database seeded with demo data.")


if __name__ == "__main__":
    asyncio.run(seed())
