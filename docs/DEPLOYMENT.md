# Deployment Guide

## Backend → Render.com

### 1. Create a PostgreSQL Database on Render
1. Go to [render.com](https://render.com) → **New** → **PostgreSQL**
2. Name it `editionsystem-db`, choose Free or Starter tier
3. After creation, copy the **Internal Database URL**

### 2. Deploy the Backend Web Service
1. Go to **New** → **Web Service** → connect your GitHub repo
2. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Environment:** Node
3. Add these **Environment Variables** in the Render dashboard:

| Variable | Value |
|---|---|
| `DATABASE_URL` | Internal Database URL from step 1 |
| `JWT_SECRET` | A long random string (e.g. `openssl rand -hex 32`) |
| `NODE_ENV` | `production` |
| `FRONTEND_URL` | `https://mpho-editions.com` |
| `CLOUDINARY_CLOUD_NAME` | Your Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Your Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Your Cloudinary API secret |

4. Deploy — note your service URL e.g. `https://editionsystem-api.onrender.com`

### 3. Run Database Migrations
After first deploy, open the Render **Shell** tab and run:
```bash
npx prisma migrate deploy
```

---

## Frontend → Namecheap (cPanel Shared Hosting)

### 1. Set the Production API URL
Update `.env.production` with your actual Render URL:
```
VITE_API_URL=https://editionsystem-api.onrender.com
```
> Replace with the actual URL shown on your Render service dashboard.

### 2. Build the Frontend
Run locally:
```bash
npm run build
```
This creates a `dist/` folder.

### 3. Upload to Namecheap
1. Log in to **cPanel** on Namecheap
2. Open **File Manager** → navigate to `public_html/`
3. Upload **all contents inside `dist/`** (not the folder itself) to `public_html/`
   - This includes `index.html`, `assets/`, and `.htaccess`
4. The `.htaccess` file is already included (from `public/.htaccess`) and handles React Router client-side routing

### 4. Verify
- Visit your domain — the site should load
- All page refreshes and direct URL navigation should work (handled by `.htaccess`)

---

## Quick Reference

| Service | URL |
|---|---|
| Backend API | `https://editionsystem-api.onrender.com` |
| Frontend | `https://mpho-editions.com` |
| Admin Panel | `https://mpho-editions.com/admin` |
