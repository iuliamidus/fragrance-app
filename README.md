# ScentWise MVP Scaffold

This repository contains the initial scaffold for the ScentWise MVP described in the PRD. It provides a Next.js frontend, FastAPI backend, shared configuration, and SQLAlchemy models so the project can evolve without rework later.

## Repository layout

```
frontend/  # Next.js App Router + Tailwind + ShadCN starter
backend/   # FastAPI app with routers, schemas, and placeholder logic
config/    # Shared runtime configuration (Pydantic BaseSettings)
database/  # SQLAlchemy models + async session helpers
```

## Frontend (Next.js + Tailwind + ShadCN)

```bash
cd frontend
npm install
npm run dev
```

- App Router pages for home, onboarding, fragrance list, and profile views
- Components showcase Tailwind styling and ShadCN-inspired primitives
- API helpers are stubbed to call the FastAPI server once endpoints ship

## Backend (FastAPI)

```bash
cd backend
poetry install
poetry run uvicorn app.main:app --reload
```

- Routers match the PRD endpoints (auth, recommendations, fragrances, reviews, retailers, user profile)
- Pydantic schemas and placeholder responses explain where business logic will live
- `database/` holds SQLAlchemy models for User, TasteProfile, Fragrance, Review, and Store entities

## Shared configuration

`config/settings.py` centralizes environment settings. Override defaults with `.env` variables prefixed by `SCENTWISE_`, e.g. `SCENTWISE_DATABASE_URL`.

## Next steps

1. Replace in-memory fixtures with real database calls using the provided SQLAlchemy models.
2. Implement proper authentication + password hashing and wire up onboarding submissions.
3. Connect the frontend data-fetching helpers to live endpoints and introduce state management as needed.
