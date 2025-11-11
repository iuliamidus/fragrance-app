# ScentWise MVP Scaffold

This repository contains the initial scaffold for the ScentWise MVP described in the PRD. It provides a Next.js frontend, FastAPI backend, shared configuration, and SQLAlchemy models so the project can evolve without rework later.

## Repository layout

```
frontend/  # Next.js App Router + Tailwind + ShadCN starter
backend/   # FastAPI app with routers, schemas, and placeholder logic
config/    # Shared runtime configuration (Pydantic BaseSettings)
database/  # SQLAlchemy models + async session helpers
```

## Backend (FastAPI + PostgreSQL)

1. Create a `.env` file at the project root with your database connection string (either `DATABASE_URL` or `SCENTWISE_DATABASE_URL`). Example:
   ```
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/scentwise
   ```
   The backend automatically upgrades this to `asyncpg` for you.
2. Install dependencies and seed demo data:
   ```bash
   cd backend
   poetry install
   poetry run python ../database/init_db.py
   ```
3. Start the API:
   ```bash
   poetry run uvicorn app.main:app --reload
   ```
   Swagger docs live at http://localhost:8000/docs.

## Frontend (Next.js + Tailwind + ShadCN)

1. Install packages:
   ```bash
   cd frontend
   npm install
   ```
2. Tell the UI where the API lives (defaults to `http://localhost:8000` but you can override):
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```
   Add this to `frontend/.env.local` if you prefer.
3. Run the dev server:
   ```bash
   npm run dev
   ```
   The refreshed UI is available at http://localhost:3000 and now pulls live data (fragrances, retailers, reviews, taste profiles) from the FastAPI backend.

## Seed data + onboarding

- `database/init_db.py` creates the schema and inserts a sample user (`id=1`), taste profile, fragrances, stores, and reviews so the app has something to render immediately.
- The onboarding flow updates `PUT /user/1/taste-profile`, which in turn drives the recommendations endpoint (`/recommendations/1`) and the profile view.

## API highlights

- Auth: `POST /auth/register`, `POST /auth/login` (stubs)
- Onboarding/profile: `GET/PUT /user/{id}` & `/user/{id}/taste-profile`
- Fragrance catalogue: `GET /fragrances`, `GET /fragrance/{id}`, `POST /fragrance/new`
- Community: `GET /reviews/{fragrance_id}`, `POST /review/new`
- Retail: `GET /retailers/{fragrance_id}`
- Recommendations: `GET /recommendations/{user_id}` (rule-based similarity seeded from taste profiles)

## Suggested workflow

1. Update SQLAlchemy models in `database/models.py` when the PRD evolves.
2. Extend or add routers in `backend/app/api/routes/*` for new endpoints.
3. Seed additional fixtures through `database/init_db.py` or your own migrations.
4. Connect new UI flows by calling the API helpers in `frontend/lib/api.ts` (server components) or `apiFetch` (client components).

## Next milestones

- Swap the rule-based engine for an AI embedding service.
- Add proper auth (hashed passwords + JWT) and user creation flows.
- Expand the fragrance dataset and retailer coverage.
- Layer on analytics/telemetry once deployed.

End of README.
