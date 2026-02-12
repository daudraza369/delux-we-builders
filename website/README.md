# D-Lux We Builders Website

React + Vite frontend with Express backend, SQLite database, and admin CMS.

## Quick Start

```bash
# From project root
npm run build
npm run start
```

## Development

Run the backend and frontend separately so the Vite proxy works:

```bash
# Terminal 1 – API server (port 5174)
npm run server

# Terminal 2 – Vite dev server
npm run dev
```

## Project Structure

- `server/` – Express API and SQLite
- `src/` – React app
- `public/` – Static assets
- `data/` – SQLite DB (created at runtime, gitignored)

## Environment

Copy `.env.example` to `.env` and set values. See [DEPLOYMENT.md](../DEPLOYMENT.md) in the project root for Coolify deployment.
