from pydantic import EmailStr, Field

from .base import APIModel
from .taste_profile import TasteProfileRead


class UserBase(APIModel):
    name: str
    email: EmailStr
    bio: str | None = None
    profile_picture: str | None = None


class UserCreate(UserBase):
    password: str = Field(min_length=8)


class UserRead(UserBase):
    id: int
    taste_profile: TasteProfileRead | None = None


class UserUpdate(APIModel):
    name: str | None = None
    bio: str | None = None
    profile_picture: str | None = None
