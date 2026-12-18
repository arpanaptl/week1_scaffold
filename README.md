# Week 1 project scaffold

## Prerequisites
- Node.js 20 or newer
- npm
- MongoDB Atlas connection string (needed for register/login and database-backed routes)

## Frontend
```bash
cd web
npm install
npm run dev
```
Open http://localhost:5173. The Vite app imports reusable components from `web/shared-ui/components`.

## Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and set MONGO_URI and a strong JWT_SECRET
npm run dev
```
Health check: `GET http://localhost:5000/api/health` returns `{ "status": "ok", "timestamp": "..." }`.

Register: `POST /api/v1/auth/register` with JSON `{ "name":"Test User", "email":"test@example.com", "password":"password123" }`.
Login: `POST /api/v1/auth/login` with JSON `{ "email":"test@example.com", "password":"password123" }`.
Protected test: `GET /api/v1/test/protected` with header `Authorization: Bearer <token>`.

## Week 1 verification
```bash
cd web && npm run build
cd ../backend && npm test
```
Then start the backend with a valid Atlas URI and confirm the health endpoint returns HTTP 200. Do not commit `.env`; only commit `.env.example`.

## GitHub submission
```bash
git init
git add .
git commit -m "feat: week 1 web scaffolding and db foundations"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```
