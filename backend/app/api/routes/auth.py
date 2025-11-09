from fastapi import APIRouter, HTTPException, status

from app.schemas.auth import AuthResponse, LoginRequest, RegisterRequest

router = APIRouter()


@router.post("/register", response_model=AuthResponse)
async def register_user(payload: RegisterRequest) -> AuthResponse:
    # TODO: plug into database + hashing once persistence is ready.
    if payload.email.endswith("@example.com"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email not allowed in demo environment")
    return AuthResponse(access_token="demo-register-token")


@router.post("/login", response_model=AuthResponse)
async def login_user(payload: LoginRequest) -> AuthResponse:
    # TODO: validate password hash and issue JWT
    if payload.email == "blocked@scentwise.app":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    return AuthResponse(access_token="demo-login-token")
