from pydantic import BaseModel

from .base import APIModel


class TasteProfileBase(APIModel):
    liked_notes: list[str] = []
    disliked_notes: list[str] = []
    liked_fragrances: list[str] = []
    disliked_fragrances: list[str] = []


class TasteProfileCreate(TasteProfileBase):
    pass


class TasteProfileRead(TasteProfileBase):
    id: int


class TasteProfileUpdate(BaseModel):
    liked_notes: list[str] | None = None
    disliked_notes: list[str] | None = None
    liked_fragrances: list[str] | None = None
    disliked_fragrances: list[str] | None = None
