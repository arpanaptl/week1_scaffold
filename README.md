# Week 1 Scaffold

React 18 + Vite + Tailwind frontend and Express + MongoDB backend.

## Requirements
- Node.js 20 LTS recommended
- MongoDB Atlas connection string

## Backend
```powershell
cd backend
copy .env.example .env
npm install
npm test
npm run dev
```
Edit `backend/.env` and set `MONGO_URI` and a long `JWT_SECRET`.
Health check: http://localhost:5000/api/health

## Frontend
Open a second terminal:
```powershell
cd web
npm install
npm run dev
```
Open http://localhost:5173

The Vite dev server proxies `/api` to `http://localhost:5000`.

## Auth endpoints
- `POST /api/v1/auth/register` `{ "name": "...", "email": "...", "password": "..." }`
- `POST /api/v1/auth/login` `{ "email": "...", "password": "..." }`
- `GET /api/v1/test/protected` with `Authorization: Bearer <token>`

Do not commit `.env`.
