from fastapi import FastAPI

from app.api.routes import auth, fragrances, recommendations, retailers, reviews, users

app = FastAPI(title="ScentWise API", version="0.1.0")

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(users.router, prefix="/user", tags=["user"])
app.include_router(recommendations.router, prefix="/recommendations", tags=["recommendations"])
app.include_router(fragrances.router, tags=["fragrances"])
app.include_router(reviews.router, tags=["reviews"])
app.include_router(retailers.router, tags=["retailers"])


@app.get("/health", tags=["health"])
async def health_check():
    return {"status": "ok"}
