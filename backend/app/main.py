from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import auth, fragrances, recommendations, retailers, reviews, users

app = FastAPI(title="ScentWise API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(users.router, prefix="/user", tags=["user"])
app.include_router(recommendations.router, prefix="/recommendations", tags=["recommendations"])
app.include_router(fragrances.router, tags=["fragrances"])
app.include_router(reviews.router, tags=["reviews"])
app.include_router(retailers.router, tags=["retailers"])


@app.get("/health", tags=["health"])
async def health_check():
    return {"status": "ok"}
