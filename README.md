# Mpho Editions — Luxury Resort Management System

> A full-stack hotel and resort management platform powering [mpho-editions.com](https://mpho-editions.com). Built with React, Node.js, PostgreSQL, and deployed on Namecheap + Render.

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=flat&logo=cloudinary&logoColor=white)](https://cloudinary.com/)

---

## Overview

Mpho Editions is a luxury resort management system with a public-facing website and a full admin dashboard. It supports resort listings, room management, dynamic pricing calendars, bookings, image uploads, and rich content management for dining, experiences, and accommodation pages.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS, Framer Motion |
| **Backend** | Node.js, Express.js, TypeScript |
| **Database** | PostgreSQL (hosted on Render) |
| **ORM** | Prisma |
| **Image Storage** | Cloudinary |
| **Authentication** | JWT (JSON Web Tokens) |
| **Frontend Hosting** | Namecheap cPanel |
| **Backend Hosting** | Render |

---

## Features

### Public Website
- **Homepage** — Hero video, resort showcase, experiences, dining highlights
- **Resort Pages** — Detailed resort pages with galleries, pricing calendar, and booking
- **Availability Calendar** — Dynamic pricing calendar with admin-set prices per date range
- **Booking Flow** — Multi-step room selection and booking process
- **Dining & Accommodation** — Content-managed pages per resort
- **Experiences** — Curated experiences with rich media
- **Responsive Design** — Fully optimised for mobile, tablet, and desktop

### Admin Dashboard
- **Resort Management** — Create, edit, and delete resorts with image/video uploads
- **Room Management** — Manage rooms with galleries, pricing, and availability
- **Calendar Pricing** — Set custom prices per resort for any date range
- **Content Management** — Manage dining, accommodation, and experience pages
- **Booking Management** — View and manage all guest bookings
- **User Management** — Admin and Super Admin role management
- **Dashboard Analytics** — Overview of bookings, revenue, and occupancy

---

## Project Structure

```
editionsystem/
├── src/                        # Frontend source (React + TypeScript)
│   ├── components/             # Shared UI components (Navbar, Footer, Calendar...)
│   ├── pages/                  # Route pages (Home, Resort, Admin, Booking...)
│   │   └── admin/              # Admin dashboard pages
│   └── services/               # API service layer
├── backend/                    # Backend source (Express + TypeScript)
│   ├── src/
│   │   ├── controllers/        # Route handlers
│   │   ├── routes/             # Express route definitions
│   │   ├── middleware/         # Auth, error handling, upload middleware
│   │   └── config/             # Database, Cloudinary configuration
│   └── prisma/
│       ├── schema.prisma       # Database schema
│       └── migrations/         # Prisma migration history
├── public/                     # Static assets (logos, images)
├── docs/                       # Project documentation
├── dist/                       # Built frontend (generated — upload to Namecheap)
├── .env                        # Frontend environment variables
├── .htaccess                   # Namecheap SPA routing config
└── render.yaml                 # Render deployment config
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Cloudinary account

### 1. Clone the repository

```bash
git clone https://github.com/Jean-Aime/editionsystem.git
cd editionsystem
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

**Frontend** — create `.env` in the root:
```env
VITE_API_URL=http://localhost:5000
```

**Backend** — create `backend/.env`:
```env
DATABASE_URL=postgresql://user:password@host/dbname
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NODE_ENV=development
PORT=5000
```

### 5. Set up the database

```bash
cd backend
npx prisma migrate deploy
npx prisma generate
```

### 6. Start development servers

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend** (in a new terminal):
```bash
npm run dev
```

Frontend runs at `http://localhost:5173` · Backend runs at `http://localhost:5000`

---

## Deployment

### Backend → Render
1. Push to GitHub — Render auto-deploys from `main` branch
2. Set all environment variables in Render Dashboard → Environment
3. Build command: `npm run build`
4. Start command: `npm start`

### Frontend → Namecheap cPanel
1. Build the frontend: `npm run build`
2. Upload the contents of `dist/` to `public_html` via File Manager or FTP
3. The `.htaccess` file handles SPA client-side routing

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Server health check |
| `POST` | `/api/auth/login` | Admin login |
| `GET` | `/api/resorts` | List all resorts |
| `GET` | `/api/resorts/:slug` | Get resort by slug |
| `GET` | `/api/resort-pricing/:id/calendar` | Public pricing calendar |
| `POST` | `/api/resort-pricing/set` | Set resort pricing (Admin) |
| `GET` | `/api/rooms` | List rooms |
| `POST` | `/api/upload/image` | Upload image to Cloudinary |
| `GET` | `/api/bookings` | List bookings (Admin) |
| `POST` | `/api/bookings` | Create booking |
| `GET` | `/api/dashboard/stats` | Dashboard statistics |

---

## Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `JWT_SECRET` | ✅ | Secret key for JWT signing |
| `CLOUDINARY_CLOUD_NAME` | ✅ | Cloudinary account cloud name |
| `CLOUDINARY_API_KEY` | ✅ | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | ✅ | Cloudinary API secret |
| `NODE_ENV` | ✅ | `development` or `production` |
| `PORT` | ❌ | Server port (default: 5000) |
| `FRONTEND_URL` | ❌ | Allowed CORS origin |

---

## License

Private project — all rights reserved © Mpho Editions.
