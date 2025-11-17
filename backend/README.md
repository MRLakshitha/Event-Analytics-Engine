# Unified Event Analytics Engine (Backend + static frontend)

## Quickstart (local)
1. Backend
   - cd backend
   - copy `.env.example` → `.env` and edit if needed
   - npm install
   - npm start
   Backend will run at http://localhost:4000

2. Frontend (static)
   - open `frontend/index.html` in your browser (you can also serve via a static server)
   - demo UI will call backend on http://localhost:4000

## Quickstart (docker)
- From project root:
  docker-compose up --build
- This starts `mongo` and `backend`. Frontend is static; open `frontend/index.html` locally.

## Notes
- Use Postman or the provided UI to register -> login -> register-app -> get apiKey -> send events -> query analytics.
- For production, use HTTPS, stronger secrets, Redis for rate-limiting, and a proper build step for frontend.
