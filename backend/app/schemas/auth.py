from pydantic import EmailStr, Field

from .base import APIModel


class RegisterRequest(APIModel):
    name: str
    email: EmailStr
    password: str = Field(min_length=8)


class LoginRequest(APIModel):
    email: EmailStr
    password: str


class AuthResponse(APIModel):
    access_token: str
    token_type: str = "bearer"
