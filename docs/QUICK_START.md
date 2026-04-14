# 🚀 Quick Start Guide - Edition Hotel Management System

## Option 1: Automated Startup (Recommended) ⚡

### Step 1: Start XAMPP MySQL
```
1. Open XAMPP Control Panel
2. Click "Start" next to MySQL
3. Wait for green indicator
```

### Step 2: Run Startup Script
```
Double-click: start-system.bat
```

### Step 3: Done! 🎉
```
✅ Backend running on http://localhost:5000
✅ Frontend running on http://localhost:5173
✅ Browser opens automatically
```

---

## Option 2: Manual Startup 🔧

### Step 1: Start MySQL
```
Open XAMPP → Start MySQL
```

### Step 2: Start Backend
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

### Step 3: Start Frontend (New Terminal)
```bash
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

### Step 4: Open Browser
```
Go to: http://localhost:5173
```

---

## First Time Setup 🛠️

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd ..
npm install
```

### 2. Setup Database
```bash
cd backend
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

### 3. Create Environment Files

**Backend (.env):**
```env
DATABASE_URL="mysql://root:@localhost:3306/editionsystem"
JWT_SECRET="your-secret-key-here"
PORT=5000
NODE_ENV=development
```

**Frontend (.env):**
```env
VITE_API_URL=http://localhost:5000
```

### 4. Start System
```bash
# Use automated script:
start-system.bat

# Or manual start (see Option 2 above)
```

---

## Login Credentials 🔐

### Admin Access:
```
Email:    admin@editionsystem.com
Password: admin123
URL:      http://localhost:5173/admin
```

### Guest Access:
```
Email:    guest@example.com
Password: guest123
URL:      http://localhost:5173
```

---

## System Check ✅

### Check Backend Health:
```bash
curl http://localhost:5000/api/health
```

**Expected Response:**
```json
{
  "status": "success",
  "message": "Edition Hotel Management System API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Check Frontend:
```
Open browser: http://localhost:5173
Should see: Edition Hotel homepage
```

### Check Admin Panel:
```
Open browser: http://localhost:5173/admin
Should see: Login page
```

---

## Common Issues & Quick Fixes 🔧

### Issue 1: "Cannot connect to server"

**Quick Fix:**
```bash
# Run this:
check-backend.bat

# If backend not running:
cd backend
npm run dev
```

---

### Issue 2: Port Already in Use

**Backend (Port 5000):**
```bash
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Frontend (Port 5173):**
```bash
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

---

### Issue 3: MySQL Not Running

**Fix:**
```
1. Open XAMPP Control Panel
2. Click "Start" next to MySQL
3. Wait for green indicator
4. Restart backend server
```

---

### Issue 4: Database Not Found

**Fix:**
```bash
cd backend
npm run prisma:migrate
npm run prisma:seed
```

---

## Features Overview 🎯

### For Users (Frontend):
- ✅ Browse resorts and rooms
- ✅ Beautiful booking calendar
- ✅ Select dates and rooms
- ✅ Make reservations
- ✅ View booking history
- ✅ See real-time availability
- ✅ Custom pricing per date

### For Admin (Backend):
- ✅ Manage bookings
- ✅ Manage resorts and rooms
- ✅ Manage users
- ✅ Track payments
- ✅ Block dates for maintenance
- ✅ Set custom pricing
- ✅ View calendar availability
- ✅ Manage content (journal)

---

## File Structure 📁

```
editionsystem/
├── backend/                 # Express.js API
│   ├── src/
│   │   ├── controllers/    # Business logic
│   │   ├── routes/         # API endpoints
│   │   ├── middleware/     # Auth, errors
│   │   └── server.ts       # Entry point
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   └── seed.ts         # Sample data
│   └── .env                # Backend config
├── src/                     # React frontend
│   ├── components/         # UI components
│   ├── pages/              # Page components
│   ├── services/           # API services
│   └── utils/              # Helper functions
├── .env                     # Frontend config
├── start-system.bat        # Automated startup
├── check-backend.bat       # Backend checker
└── README.md               # Documentation
```

---

## API Endpoints 📡

### Public Endpoints:
```
GET  /api/health                    # Health check
GET  /api/resorts                   # List resorts
GET  /api/resorts/:slug             # Resort details
GET  /api/resorts/:slug/rooms       # Resort rooms
POST /api/auth/login                # User login
POST /api/auth/register             # User registration
GET  /api/calendar/availability     # Check availability
```

### Protected Endpoints (Require Auth):
```
GET  /api/bookings/my-bookings      # User's bookings
POST /api/bookings                  # Create booking
GET  /api/bookings/:id              # Booking details
```

### Admin Endpoints (Require Admin Role):
```
GET    /api/bookings/admin/all      # All bookings
POST   /api/resorts                 # Create resort
PUT    /api/resorts/:id             # Update resort
DELETE /api/resorts/:id             # Delete resort
POST   /api/calendar/block          # Block dates
POST   /api/calendar/price          # Set pricing
GET    /api/users                   # List users
GET    /api/payments                # List payments
```

---

## Development Workflow 💻

### Daily Startup:
```bash
1. Open XAMPP → Start MySQL
2. Double-click: start-system.bat
3. Wait for browser to open
4. Start coding!
```

### Making Changes:

**Backend Changes:**
```bash
1. Edit files in backend/src/
2. Server auto-restarts (nodemon)
3. Test changes immediately
```

**Frontend Changes:**
```bash
1. Edit files in src/
2. Vite hot-reloads automatically
3. See changes in browser instantly
```

**Database Changes:**
```bash
1. Edit backend/prisma/schema.prisma
2. Run: npm run prisma:migrate
3. Run: npm run prisma:generate
4. Restart backend server
```

---

## Testing 🧪

### Test Backend:
```bash
# Health check
curl http://localhost:5000/api/health

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@editionsystem.com","password":"admin123"}'

# Get resorts
curl http://localhost:5000/api/resorts
```

### Test Frontend:
```
1. Open http://localhost:5173
2. Browse resorts
3. Try booking flow
4. Login as admin
5. Test admin features
```

---

## Useful Commands 📝

### Backend:
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run prisma:studio    # Open database GUI
npm run prisma:migrate   # Run migrations
npm run prisma:seed      # Seed database
```

### Frontend:
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run preview          # Preview production build
```

---

## Next Steps 🎯

1. ✅ System is running
2. ✅ Login as admin
3. ✅ Explore admin panel
4. ✅ Create test booking
5. ✅ Block some dates
6. ✅ Set custom pricing
7. ⏳ Configure Stripe (optional)
8. ⏳ Deploy to production

---

## Support 📞

### Documentation:
- **README.md** - Overview
- **TROUBLESHOOTING.md** - Fix issues
- **CALENDAR_MANAGEMENT.md** - Calendar guide
- **CONNECTION_PREVENTION.md** - Connection system

### Quick Help:
```bash
# Check backend status
check-backend.bat

# Start everything
start-system.bat

# View database
cd backend
npm run prisma:studio
```

---

## Success Checklist ✅

Before you start working:

- [ ] XAMPP MySQL is running (green indicator)
- [ ] Backend server is running (http://localhost:5000)
- [ ] Frontend server is running (http://localhost:5173)
- [ ] Can access homepage
- [ ] Can login as admin
- [ ] No red error banner showing

**If all checked, you're ready to go! 🚀**

---

**Built with ❤️ for Edition Hotel Management System**
