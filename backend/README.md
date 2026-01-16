# MERN Backend

Express + MongoDB backend scaffold for a MERN project.

Quick start

1. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies:

```bash
cd backend
npm install
```

3. Run in development:

```bash
npm run dev
```

API endpoints
- `POST /api/auth/register` — register with `{ name, email, password }`
- `POST /api/auth/login` — login with `{ email, password }`
- `GET /api/users/profile` — protected, requires `Authorization: Bearer <token>`
