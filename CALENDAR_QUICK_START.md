# 🎯 QUICK START - Calendar Management System

## 🚀 Start Everything

```bash
# Terminal 1 - Backend
cd backend
npm run prisma:seed    # Run this FIRST TIME ONLY
npm run dev

# Terminal 2 - Frontend  
npm run dev
```

## 🔐 Login

**Admin**: admin@editionsystem.com / admin123

## 📍 Access Calendar

**URL**: http://localhost:5173/admin/calendar

## 🎨 What You'll See

### 1️⃣ Select Resort & Room
- Dropdown to choose resort (Reethi Rah, Palmilla, Cape Town)
- Dropdown to choose room (Grand Water Villa, Beach Villa, Deluxe Suite)

### 2️⃣ Three Tabs

**VIEW CALENDAR** 📅
- See all blocked dates
- See all price overrides
- Delete any entry with trash icon

**BLOCK DATES** 🚫
- Start Date + End Date
- Block Type (BLOCKED or MAINTENANCE)
- Reason (optional text)
- Submit button

**SET PRICING** 💰
- Start Date + End Date
- Price per night ($)
- Submit button

## 📊 Sample Data Included

After running `npm run prisma:seed`:

**Grand Water Villa** (Room 1)
- 🔴 Maintenance: 7 days (10 days from today)
- 🔴 Private Event: 3 days (30 days from today)

**Beach Villa with Pool** (Room 2)
- 💰 High Season: $2,500/night for 14 days (20 days from today)
- 💰 Weekend: $2,200/night for 2 days (5 days from today)

**Deluxe Suite** (Room 3)
- 🔴 Renovation: 2 days (15 days from today)
- 💰 Promo: $999/night for 5 days (40 days from today)

## ✅ Test It

1. Login as admin
2. Go to Calendar Management
3. Select "Mpho Editions Reethi Rah"
4. Select "Grand Water Villa"
5. Click "View Calendar" tab
6. You should see 2 blocked date ranges!

## 🎨 Design Matches

✅ Same style as Admin Bookings page
✅ Same style as Admin Resorts page
✅ White background, stone borders
✅ Montserrat + Cormorant fonts
✅ Responsive (mobile, tablet, desktop)

## 🔧 Backend Routes

All working and tested:
- ✅ POST /api/calendar/block
- ✅ GET /api/calendar/blocks/:roomId
- ✅ DELETE /api/calendar/block/:id
- ✅ POST /api/calendar/price
- ✅ GET /api/calendar/prices/:roomId
- ✅ DELETE /api/calendar/price/:id

## 📱 Next: Connect to User Booking Flow

The AvailabilityChecker component can now fetch:
- Real blocked dates from database
- Real custom prices from database
- Show accurate availability to users

---

**Everything is ready to test! 🎉**
