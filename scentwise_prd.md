# ScentWise – Product Requirements Document (PRD)

## 1. Product Overview
**Product Name:** ScentWise  
**Version:** MVP v1.0  
**Owner:** Iulia  

ScentWise is an AI-powered fragrance discovery platform that helps users find perfumes suited to their preferences through intelligent recommendations, a modern UI, and a supportive fragrance community.

---

## 2. Problem Statement
Users face overwhelming choice when trying to discover new fragrances. Existing fragrance communities (e.g., Fragrantica) are rich in information but outdated in design and lack personalised AI-driven guidance. Users want a modern tool that simplifies discovery and reduces blind-buying risks.

---

## 3. Target Users
- Beginners who need guided exploration
- Casual fragrance enthusiasts
- Hobbyist fragrance lovers who enjoy reviews and community
- Shoppers looking for where to sample and affordable purchasing options

---

## 4. MVP Goals
- Create taste profiles in under 2 minutes
- Provide personalised fragrance recommendations
- Allow users to read/write reviews
- Show where to sample fragrances
- Provide basic retailer price links
- Ensure modern, intuitive UI

---

## 5. Core Features

### 5.1 Smart Onboarding (Notes + Known Fragrances)
- Users select fragrance notes (e.g., floral, gourmand, citrus)
- Users optionally select fragrances they already like
- Outputs a taste profile

### 5.2 Personalised AI Recommendations
- Rule-based or similarity-based engine
- Top 10 recommendations
- Updates dynamically based on user likes/dislikes

### 5.3 Fragrance Database (500–1500 curated entries)
- Notes, accords, brand, season, longevity, price range
- Retailer links
- Image assets

### 5.4 Community Reviews & Notes
- Text reviews
- Rating system (1–10 or Like/Love/Dislike)
- Private notes
- Profiles showing similar users

### 5.5 Sample & Retailer Finder
- Show stores where fragrances can be sampled
- Static list for MVP
- Retailer links for online purchase

### 5.6 Price Tracking (Basic)
- Show retailer prices or “check price” link
- Manual or semi-automatic updates

### 5.7 User Accounts
- Email + password login
- Profile with saved scents, reviews, taste profile

---

## 6. User Stories & Acceptance Criteria

### Onboarding
**As a** new user, **I want** to select notes and fragrances, **so I can** get personalised recommendations.  
✅ Must allow skipping  
✅ Must store taste profile

### Recommendations
**As a** user, **I want** personalised recommendations, **so I can** discover perfumes efficiently.  
✅ At least 10 recommendations  
✅ Refreshes on profile updates

### Reviews
**As a** user, **I want** to read/write reviews, **so I can** share experiences.  
✅ Text + rating supported

### Retailer Finder
**As a** user, **I want** to know where to test or buy a fragrance, **so I can** decide confidently.  
✅ Minimum 3 retailer links

---

## 7. Roadmap

### MVP
- Onboarding
- Recommendations
- Fragrance DB
- Reviews
- Community lite
- Sample finder
- Retailer links
- User profiles

### Phase 2
- OAuth login
- Push notifications
- Price alerts
- Follow system
- Sentiment analysis
- Map-based store finder
- Advanced filters

### Phase 3
- ML embeddings
- Scent twin algorithm
- Personal scent graph
- Affiliate integrations
- Subscription sample box
- AI visual scent quiz

---

## 8. Data Model / Schema

### User
- user_id (PK)
- name
- email
- password_hash
- bio
- profile_picture
- taste_profile_id (FK)
- created_at

### TasteProfile
- taste_profile_id (PK)
- liked_notes (array)
- disliked_notes (array)
- liked_fragrances (array)
- disliked_fragrances (array)

### Fragrance
- fragrance_id (PK)
- name
- brand
- notes (array)
- accords (array)
- performance
- sillage
- season
- description
- images (array)
- price_range
- retailer_links (array)

### Review
- review_id (PK)
- user_id (FK)
- fragrance_id (FK)
- rating
- review_text
- created_at

### Store
- store_id (PK)
- name
- address
- country
- supported_brands (array)

---

## 9. API Endpoints

### Auth
- POST /auth/register
- POST /auth/login

### Recommendations
- GET /recommendations/{user_id}

### Fragrance
- GET /fragrances
- GET /fragrance/{id}
- POST /fragrance/new (admin)

### Reviews
- GET /reviews/{fragrance_id}
- POST /review/new

### User
- GET /user/{id}
- PUT /user/{id}
- GET /user/{id}/taste-profile
- PUT /user/{id}/taste-profile

### Retailers
- GET /retailers/{fragrance_id}

---

## 10. Tech Stack
**Frontend:** Next.js/React, Tailwind, ShadCN  
**Backend:** FastAPI (Python) or Node.js  
**Database:** PostgreSQL or Supabase  
**AI Layer:** Simple similarity + optional embeddings  
**Storage:** S3 or Supabase storage

---

## 11. System Architecture (MVP)
Frontend → Backend/API → PostgreSQL Database  
Backend → AI module → Recommendation algorithm

---

## 12. Wireframe Descriptions
- **Onboarding:** Grid of notes, fragrance selection
- **Home:** Recommendations feed
- **Fragrance Page:** Notes, reviews, prices, sampling locations
- **Community:** Review feed
- **Profile:** Saved scents, reviews, taste profile

---

## 13. Codex Implementation Plan
- Generate folder structure (frontend + backend)
- Scaffold endpoints
- Setup DB schema
- Implement basic recommendation algorithm
- Build onboarding UI
- Build fragrance detail page
- Build reviews and profiles
- Connect retailer + sample data

---

End of Document.

