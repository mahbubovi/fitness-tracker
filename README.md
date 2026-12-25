# Fit Tracker
- frontend/: React Native (Expo). App.js, src/Dashboard.js, src/LogForm.js, src/api.js
- backend/: Express + PostgreSQL. src/index.js, src/routes.js, src/db.js

Local: in each folder copy `.env.example` to `.env` and run `npm install`. Backend: `npm run dev`. Frontend: `npx expo start`.

Vercel: two projects from one repo. Root `backend` with `DATABASE_URL`; root `frontend` with `EXPO_PUBLIC_API_URL`.
