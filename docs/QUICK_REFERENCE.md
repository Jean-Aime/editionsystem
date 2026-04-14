# 🚀 QUICK REFERENCE CARD

## ⚡ QUICK START COMMANDS

### First Time Setup:
```bash
# Option 1: Automated (Windows)
setup-backend.bat

# Option 2: Manual
cd backend
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

### Daily Development:
```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
npm run dev
```

---

## 🔗 IMPORTANT URLS

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000 |
| API Health | http://localhost:5000/api/health |
| Prisma Studio | http://localhost:5555 |
| phpMyAdmin | http://localhost/phpmyadmin |

---

## 🔑 DEFAULT CREDENTIALS

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@editionsystem.com | admin123 |
| Guest | guest@example.com | guest123 |

---

## 📡 CORE API ENDPOINTS

### Authentication
```
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile (protected)
```

### Resorts
```
GET  /api/resorts
GET  /api/resorts/:slug
POST /api/resorts (admin)
```

### Bookings
```
GET  /api/bookings/availability
POST /api/bookings (protected)
GET  /api/bookings/my-bookings (protected)
```

### Payments
```
POST /api/payments/create-intent (protected)
POST /api/payments/confirm (protected)
```

---

## 🛠️ USEFUL COMMANDS

### Backend:
```bash
npm run dev              # Start dev server
npm run build            # Build for production
npm run prisma:studio    # Open database GUI
npm run prisma:migrate   # Run migrations
npm run prisma:seed      # Seed database
```

### Database:
```bash
# Reset database (WARNING: Deletes all data)
npx prisma migrate reset

# View database
npm run prisma:studio
```

---

## 🧪 QUICK API TEST

### 1. Health Check:
```bash
curl http://localhost:5000/api/health
```

### 2. Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@editionsystem.com","password":"admin123"}'
```

### 3. Get Resorts:
```bash
curl http://localhost:5000/api/resorts
```

---

## 📁 KEY FILES

| File | Purpose |
|------|---------|
| `backend/.env` | Environment variables |
| `backend/prisma/schema.prisma` | Database schema |
| `backend/src/server.ts` | API entry point |
| `SETUP_GUIDE.md` | Complete setup guide |
| `ARCHITECTURE.md` | System architecture |

---

## 🐛 TROUBLESHOOTING

### Backend won't start:
```bash
cd backend
npm install
npm run prisma:generate
```

### Database error:
```bash
# Check MySQL is running in XAMPP
# Verify database exists: editionsystem
# Check DATABASE_URL in .env
```

### Port already in use:
```bash
# Change PORT in backend/.env
PORT=5001
```

---

## 📊 PROJECT STATUS

✅ Backend: 100% Complete
✅ Database: 100% Complete
✅ Authentication: 100% Complete
✅ API Endpoints: 100% Complete
⏳ Frontend Integration: 0% (Next step)

---

## 🎯 NEXT STEPS

1. ✅ Start backend: `cd backend && npm run dev`
2. ✅ Test API: Visit http://localhost:5000/api/health
3. ✅ View database: `npm run prisma:studio`
4. ⏳ Connect frontend to backend
5. ⏳ Configure Stripe payments
6. ⏳ Deploy to production

---

## 📚 DOCUMENTATION

- **Setup:** `SETUP_GUIDE.md`
- **Architecture:** `ARCHITECTURE.md`
- **Summary:** `IMPLEMENTATION_SUMMARY.md`
- **Backend:** `backend/README.md`
- **API Tests:** `backend/API_TESTS.http`

---

## 💡 PRO TIPS

1. **Always run Prisma Studio** to visualize your data
2. **Use API_TESTS.http** for quick endpoint testing
3. **Check backend logs** for debugging
4. **Backup database** before major changes
5. **Read SETUP_GUIDE.md** for detailed instructions

---

## 🆘 NEED HELP?

1. Check `SETUP_GUIDE.md` for detailed instructions
2. Review `ARCHITECTURE.md` for system design
3. Test endpoints with `backend/API_TESTS.http`
4. View database with Prisma Studio
5. Check backend console for error logs

---

**Keep this card handy for quick reference! 📌**
