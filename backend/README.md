# Backend for my-app

This is a minimal Express + MongoDB backend providing customer auth endpoints.

Steps:

1. Copy `.env.example` to `.env` and edit `MONGO_URI` and `JWT_SECRET`.

2. Install dependencies:

```powershell
cd backend
npm install
```

3. Start server (dev):

```powershell
npm run dev
```

Server runs on port `5000` by default and exposes:

- `POST /api/customers/register` { name, email, password }
- `POST /api/customers/login` { email, password }

Use the returned JWT to authenticate other endpoints (not included in this minimal example).
