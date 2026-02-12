# D-Lux We Builders – Deployment Guide (Coolify)

## Architecture

- **Frontend**: React + Vite (SPA)
- **Backend**: Node.js + Express
- **Database**: SQLite (stored in `website/data/`)
- **Static files**: Served from `website/dist/` after build

## GitHub Setup

1. Initialize git (if not done):
   ```bash
   git init
   ```

2. Add and commit:
   ```bash
   git add .
   git commit -m "Initial commit"
   ```

3. Create a GitHub repo and push:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git branch -M main
   git push -u origin main
   ```

## Coolify Configuration

### Source
- Connect your GitHub repository
- Branch: `main` (or your default branch)

### Build
- **Build command**: `cd website && npm install --legacy-peer-deps && npm run build`
- **Publish directory**: Leave empty (Express serves static files)
- **Static site?**: No – this is a Node.js application

### Run
- **Start command**: `node website/server/index.js`
- **Port**: 5174 or 8080 (Coolify will map to a public port; use `PORT` env var)

### Environment Variables

Set these in Coolify’s environment configuration:

| Variable        | Required | Description                                   |
|----------------|----------|-----------------------------------------------|
| `PORT`         | No       | Port to listen on (default: 5174)             |
| `ADMIN_EMAIL`  | Yes      | Default admin email (e.g. admin@deluxwe.com)   |
| `ADMIN_PASSWORD` | Yes    | Default admin password                        |
| `JWT_SECRET`   | Yes      | Secret for JWT signing (use a strong random string) |
| `NOTIFY_EMAIL` | Yes      | Email to receive contact form submissions     |
| `SMTP_HOST`    | Yes      | SMTP server (e.g. smtp.gmail.com)             |
| `SMTP_PORT`    | No       | SMTP port (default: 587)                      |
| `SMTP_USER`    | Yes      | SMTP username                                |
| `SMTP_PASS`    | Yes      | SMTP password (Gmail: use App Password)       |

### Copy from `.env.example`

```bash
# In website folder, copy .env.example to .env and fill in values
cp website/.env.example .env
```

## Local Development

1. **Install and build**:
   ```bash
   npm run build
   ```

2. **Run server**:
   ```bash
   npm run start
   ```

3. **Development mode** (API proxy):
   - Terminal 1: `npm run dev:server` (starts Express on port 5174)
   - Terminal 2: `npm run dev:client` (starts Vite dev server with /api proxy)

## Admin Access

- URL: `https://your-domain.com/admin`
- Login: Use `ADMIN_EMAIL` and `ADMIN_PASSWORD` from your environment
