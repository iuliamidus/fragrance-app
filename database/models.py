from datetime import datetime
from typing import List

from sqlalchemy import DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


class TasteProfile(Base):
    __tablename__ = "taste_profiles"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    liked_notes: Mapped[List[str]] = mapped_column(ARRAY(String), default=list)
    disliked_notes: Mapped[List[str]] = mapped_column(ARRAY(String), default=list)
    liked_fragrances: Mapped[List[str]] = mapped_column(ARRAY(String), default=list)
    disliked_fragrances: Mapped[List[str]] = mapped_column(ARRAY(String), default=list)

    user: Mapped["User"] = relationship(back_populates="taste_profile", uselist=False)


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(120))
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    bio: Mapped[str | None] = mapped_column(Text())
    profile_picture: Mapped[str | None] = mapped_column(String(255))
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    taste_profile_id: Mapped[int | None] = mapped_column(ForeignKey("taste_profiles.id"))
    taste_profile: Mapped[TasteProfile | None] = relationship(back_populates="user")
    reviews: Mapped[List["Review"]] = relationship(back_populates="user")


class Fragrance(Base):
    __tablename__ = "fragrances"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(255))
    brand: Mapped[str] = mapped_column(String(255))
    notes: Mapped[List[str]] = mapped_column(ARRAY(String), default=list)
    accords: Mapped[List[str]] = mapped_column(ARRAY(String), default=list)
    performance: Mapped[str | None] = mapped_column(String(100))
    sillage: Mapped[str | None] = mapped_column(String(100))
    season: Mapped[str | None] = mapped_column(String(50))
    description: Mapped[str | None] = mapped_column(Text())
    images: Mapped[List[str]] = mapped_column(ARRAY(String), default=list)
    price_range: Mapped[str | None] = mapped_column(String(120))
    retailer_links: Mapped[List[str]] = mapped_column(ARRAY(String), default=list)

    reviews: Mapped[List["Review"]] = relationship(back_populates="fragrance")
    stores: Mapped[List["Store"]] = relationship(back_populates="fragrance")


class Review(Base):
    __tablename__ = "reviews"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    fragrance_id: Mapped[int] = mapped_column(ForeignKey("fragrances.id"))
    rating: Mapped[int] = mapped_column(Integer)
    review_text: Mapped[str] = mapped_column(Text())
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    user: Mapped[User] = relationship(back_populates="reviews")
    fragrance: Mapped[Fragrance] = relationship(back_populates="reviews")


class Store(Base):
    __tablename__ = "stores"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    fragrance_id: Mapped[int] = mapped_column(ForeignKey("fragrances.id"))
    name: Mapped[str] = mapped_column(String(255))
    address: Mapped[str | None] = mapped_column(Text())
    country: Mapped[str | None] = mapped_column(String(80))
    supported_brands: Mapped[List[str]] = mapped_column(ARRAY(String), default=list)

    fragrance: Mapped[Fragrance] = relationship(back_populates="stores")
