# CV Builder — Backend 🔧

**CV Builder Backend** provides authentication (local + OAuth), CV CRUD operations, and Stripe-based payments for downloading/sharing CVs.

---

## ✅ Features

- Local authentication with email/password (bcrypt + JWT)
- OAuth via **Google** and **Facebook** (Passport)
- CRUD APIs for CVs (create, read, update, delete)
- Stripe checkout session + payment confirmation for download/share protection
- Request validation using **Joi**
- MongoDB (Mongoose)
- Middleware for authentication and payment verification

---

## 🧰 Tech Stack

- Node.js (ES Modules)
- Express
- MongoDB (Mongoose)
- Passport (Google / Facebook strategies)
- Stripe
- Joi for request validation

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ (or compatible)
- MongoDB instance
- Stripe account
- Google / Facebook OAuth credentials (if using OAuth)

### Install

```bash
# from repository root
cd backend
npm install
```

### Environment

Create a `.env` file in `src/` or project root with the following variables:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/cv-builder
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
FACEBOOK_CLIENT_ID=...
FACEBOOK_CLIENT_SECRET=...
```

> Note: `CLIENT_URL` is used for OAuth callback redirects and the Stripe success/cancel URLs.

### Run

```bash
# development (nodemon)
npm run dev

# production
npm start
```

The server listens on `process.env.PORT` (default: `5000`).

---

## 🔌 API Overview

Base URL: `http://localhost:5000/api`

### Auth

- POST `/auth/register` — register a new user
  - body: { username, email, password, contactNumber? }
- POST `/auth/login` — login
  - body: { email, password }
  - response includes `token` and `user`
- GET `/auth/profile` — get logged-in user's profile (requires `Authorization: Bearer <token>`)
- GET `/auth/users` — list users (requires auth)
- PUT `/auth/:id` — update user (requires auth)
- DELETE `/auth/:id` — archive (soft-delete) user (requires auth)

#### OAuth

- GET `/auth/google` → redirects to Google OAuth flow
- GET `/auth/google/callback` → Google callback, redirects to `CLIENT_URL` with `?token=<jwt>`
- GET `/auth/facebook` and `/auth/facebook/callback` — same for Facebook

### CVs

All CV routes require authentication (Bearer token):

- POST `/cv` — create CV
- GET `/cv` — get my CVs
- GET `/cv/:id` — get CV details
- PUT `/cv/:id` — update CV
- DELETE `/cv/:id` — delete CV

Protected actions (download/share) also require a successful payment:

- GET `/cv/:id/download` — download CV (requires payment)
- POST `/cv/:id/share` — share CV (requires payment)

### Payments (Stripe)

- POST `/payment/create-session` — create Stripe checkout session
  - body: { cvId }
  - returns: { url } (redirect frontend to `url` to complete payment)
- POST `/payment/confirm` — confirm payment after successful checkout
  - body: { cvId }

Notes: After successful payment, a `Payment` record with status `SUCCESS` is created; `paymentCheck` middleware looks for this to allow download/share.

---

## 🛡️ Authentication & Security

- Passwords hashed with `bcryptjs`
- JWT tokens signed with `JWT_SECRET` (expires in 1 day)

---

## 🧪 Validation

- Request payloads validated with Joi (see `src/validations`)

---

## 📁 Important Files

- `src/server.js` — entry point
- `src/app.js` — Express app and route registration
- `src/config/db.js` — MongoDB connection
- `src/config/passport.js` — OAuth strategies
- `src/controllers/` — controllers for auth, cv, payment
- `src/models/` — Mongoose models
- `src/services/` — thin DB/service layer
- `src/middlewares/` — auth & payment middlewares

