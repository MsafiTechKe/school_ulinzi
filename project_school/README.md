# Ulinzi Complex - Node.js Website (Option C)
This project is a static front-end served by an Express backend that provides:
- Contact form endpoint (`POST /api/contact`) which appends messages to `data/messages.json`
- Protected admin endpoints to view messages (`/admin` and `/api/messages`) using HTTP Basic Auth
- Serve static site from `public/`

## Quick local run
1. Copy `.env.example` -> `.env` and set `ADMIN_USER` and `ADMIN_PASS`
2. Install dependencies:
   ```
   npm install
   ```
3. Start:
   ```
   npm start
   ```
4. Open http://localhost:3000

## Docker
Build:
```
docker build -t ulinzi-complex .
docker run -p 3000:3000 --env-file .env ulinzi-complex
```

## Notes
- Messages are stored in `data/messages.json`. For production use, connect a real database.
- The admin routes use simple Basic Auth; consider using a stronger auth solution in production.
