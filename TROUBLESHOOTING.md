# Backend Connection Troubleshooting Guide

## Problem: "Cannot connect to server" Error

This error occurs when the frontend cannot reach the backend server at `http://localhost:5000`.

---

## Quick Fix (Automated)

### Option 1: Use Startup Script
```bash
# Double-click this file:
start-system.bat
```

This will automatically:
- ✅ Check if MySQL is running
- ✅ Start backend server if not running
- ✅ Start frontend server if not running
- ✅ Open browser to application

### Option 2: Check Backend Status
```bash
# Double-click this file:
check-backend.bat
```

This will tell you if the backend is running or not.

---

## Manual Fix

### Step 1: Check MySQL (XAMPP)
1. Open XAMPP Control Panel
2. Make sure **MySQL** is running (green indicator)
3. If not, click "Start" next to MySQL

### Step 2: Start Backend Server
```bash
cd backend
npm run dev
```

**Expected Output:**
```
╔═══════════════════════════════════════════════════════════╗
║   🏨  EDITION HOTEL MANAGEMENT SYSTEM API                ║
║   Server running on: http://localhost:5000               ║
╚═══════════════════════════════════════════════════════════╝
```

### Step 3: Verify Backend is Running
Open browser and go to: `http://localhost:5000/api/health`

**Expected Response:**
```json
{
  "status": "success",
  "message": "Edition Hotel Management System API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Step 4: Start Frontend
```bash
# In a NEW terminal (keep backend running)
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

---

## Common Issues & Solutions

### Issue 1: Port 5000 Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**
```bash
# Windows: Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Then restart backend
cd backend
npm run dev
```

---

### Issue 2: MySQL Not Running

**Error:**
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```

**Solution:**
1. Open XAMPP Control Panel
2. Click "Start" next to MySQL
3. Wait for green indicator
4. Restart backend server

---

### Issue 3: Database Not Found

**Error:**
```
Error: Unknown database 'editionsystem'
```

**Solution:**
```bash
cd backend
npm run prisma:migrate
npm run prisma:seed
```

---

### Issue 4: Dependencies Not Installed

**Error:**
```
Error: Cannot find module 'express'
```

**Solution:**
```bash
# Backend dependencies
cd backend
npm install

# Frontend dependencies
cd ..
npm install
```

---

### Issue 5: Environment Variables Missing

**Error:**
```
DATABASE_URL is not defined
```

**Solution:**
1. Check `backend/.env` exists
2. Verify it contains:
```env
DATABASE_URL="mysql://root:@localhost:3306/editionsystem"
JWT_SECRET="your-secret-key-here"
PORT=5000
```

---

## Prevention System

The system now includes automatic connection monitoring:

### 1. Server Status Checker
- Red banner appears at top if backend is down
- Shows clear error message
- "Retry Connection" button to check again
- Auto-checks every 30 seconds

### 2. API Client with Health Checks
- Automatically checks server health before requests
- Shows user-friendly error messages
- Prevents confusing network errors

### 3. Environment Configuration
- `.env` file for API URL configuration
- Easy to change backend URL if needed

---

## Testing Connection

### Test 1: Health Check
```bash
curl http://localhost:5000/api/health
```

### Test 2: Login Endpoint
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@editionsystem.com\",\"password\":\"admin123\"}"
```

### Test 3: Resorts Endpoint
```bash
curl http://localhost:5000/api/resorts
```

---

## System Architecture

```
┌─────────────────┐
│   Frontend      │
│  (Port 5173)    │
│                 │
│  - React App    │
│  - API Client   │
│  - Status Check │
└────────┬────────┘
         │
         │ HTTP Requests
         │
         ▼
┌─────────────────┐
│   Backend       │
│  (Port 5000)    │
│                 │
│  - Express API  │
│  - Controllers  │
│  - Routes       │
└────────┬────────┘
         │
         │ SQL Queries
         │
         ▼
┌─────────────────┐
│   MySQL         │
│  (Port 3306)    │
│                 │
│  - Database     │
│  - Tables       │
└─────────────────┘
```

---

## Startup Checklist

Before starting work:

- [ ] XAMPP MySQL is running
- [ ] Backend server is running (`cd backend && npm run dev`)
- [ ] Frontend server is running (`npm run dev`)
- [ ] Can access http://localhost:5000/api/health
- [ ] Can access http://localhost:5173
- [ ] No red error banner on frontend

---

## Emergency Reset

If nothing works, try this complete reset:

```bash
# 1. Stop all servers (Ctrl+C in terminals)

# 2. Restart MySQL in XAMPP

# 3. Reset backend
cd backend
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev

# 4. In NEW terminal, reset frontend
cd ..
npm install
npm run dev
```

---

## Getting Help

If you still have issues:

1. Check backend terminal for error messages
2. Check browser console (F12) for errors
3. Verify all ports are available (5000, 5173, 3306)
4. Check firewall isn't blocking connections
5. Try restarting computer

---

## Files Created for Prevention

1. **`src/utils/apiClient.ts`** - Centralized API client with health checks
2. **`src/components/ServerStatusChecker.tsx`** - Visual connection status
3. **`.env`** - Environment configuration
4. **`check-backend.bat`** - Quick backend status check
5. **`start-system.bat`** - Automated startup script
6. **`src/services/api.ts`** - Updated to use new API client

---

**This should prevent the "Cannot connect to server" error from happening again! 🎉**
