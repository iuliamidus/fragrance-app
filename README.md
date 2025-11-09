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
```

### Step 2: Run the development server
```
npm run dev
```
The frontend should now be running on:  
➡️ **http://localhost:3000**

---

# 🧪 Testing the App
Once both servers are running:
- Visit `http://localhost:3000` to use the frontend UI
- API routes are available at `http://localhost:8000/docs`

---

# 📡 API Overview
Key endpoints (MVP):
- `POST /auth/register`
- `POST /auth/login`
- `GET /recommendations/{user_id}`
- `GET /fragrances`
- `GET /fragrance/{id}`
- `POST /review/new`

See full documentation in the `/backend` folder.

---

# 🧱 Development Workflow
Suggested workflow when using Codex:

1. Build or refine backend endpoint → `backend/app/routers/*`
2. Update SQLAlchemy models → `database/models.py`
3. Add frontend pages or components → `frontend/app/*`
4. Connect frontend → backend using fetch or Axios
5. Iterate using the PRD for feature accuracy

---

# 🧩 Implementation Notes
- Recommendation logic is currently a placeholder.  
- Price tracking uses static links for MVP.  
- Store locations are loaded from a small curated dataset.  
- Community features (reviews, profiles) are lightweight.

---

# 📌 Future Enhancements (Post-MVP)
- OAuth login
- Advanced embeddings for recommendations
- Store locator map
- Real-time retailer price checks
- Subscription sample boxes
- Full social features (following, feed)

---

# 🤝 Contributing
This is a solo-builder project, but PRs and improvements are welcome in future public versions.

---

# 📬 Contact
Built by **Iulia**.  
For assistance, feature ideas, or architectural questions, ask your AI engineering assistant.

---

End of README.