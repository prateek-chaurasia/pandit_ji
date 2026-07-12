# Pandit Ji booking app

FastAPI backend, responsive website, and installable mobile PWA.

## Run locally (zero-cost SQLite)

```powershell
cd D:\workspace\pandit-ji
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Open http://localhost:8000. Bookings are saved in `data/pandit_ji.db`.

## MySQL

Copy `.env.example` to `.env`, set `DATABASE_URL` to your MySQL connection string, then set that variable before starting the server. For a local MySQL stack, change the passwords in `docker-compose.yml` first, then run `docker compose up --build`.

## Mobile app

This is a PWA: open the hosted site in Chrome on Android, then choose **Install app**. It runs as a standalone app and keeps the main interface available offline. A native Play Store app can later wrap the same PWA with Capacitor or be built separately in Flutter.

## Production note

Protect `GET /api/bookings` with an admin login before deploying publicly. Use a managed MySQL service and set `ALLOWED_ORIGINS` to the public site address.
