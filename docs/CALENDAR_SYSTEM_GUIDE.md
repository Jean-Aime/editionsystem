# 📅 Calendar Management System - Complete Guide

## 🎯 Overview

The Calendar Management System allows admins to:
- **Block dates** for maintenance, private events, or unavailability
- **Set custom pricing** for high season, weekends, promotions, or special events
- **View all calendar settings** in one organized dashboard

Users will see these settings reflected in the booking calendar with accurate pricing and availability.

---

## 🚀 Getting Started

### 1. Reset and Seed Database

```bash
cd backend

# Reset database and run migrations
npm run prisma:migrate

# Seed with sample data including calendar entries
npm run prisma:seed
```

### 2. Start Backend Server

```bash
cd backend
npm run dev
```

Backend should start on: **http://localhost:5000**

### 3. Start Frontend

```bash
# In root directory
npm run dev
```

Frontend should start on: **http://localhost:5173**

---

## 📊 Sample Calendar Data Included

After seeding, you'll have:

### **Room 1: Grand Water Villa**
- ✅ **Maintenance Block**: 7 days (starting 10 days from today)
  - Reason: "Scheduled maintenance and deep cleaning"
  - Type: MAINTENANCE
  
- ✅ **Private Event Block**: 3 days (starting 30 days from today)
  - Reason: "Reserved for private corporate event"
  - Type: BLOCKED

### **Room 2: Beach Villa with Pool**
- ✅ **High Season Pricing**: 14 days (starting 20 days from today)
  - Price: $2,500/night (instead of base $1,850)
  
- ✅ **Weekend Premium**: 2 days (starting 5 days from today)
  - Price: $2,200/night

### **Room 3: Deluxe Suite**
- ✅ **Renovation Block**: 2 days (starting 15 days from today)
  - Reason: "Bathroom renovation"
  - Type: MAINTENANCE
  
- ✅ **Promotional Pricing**: 5 days (starting 40 days from today)
  - Price: $999/night (instead of base $1,200)

---

## 🎨 Admin Calendar Interface

### Access
1. Login as admin: **admin@editionsystem.com** / **admin123**
2. Navigate to: **Admin Panel → Calendar Management**

### Features

#### **Tab 1: View Calendar**
- See all blocked dates with reasons and types
- View all price overrides with date ranges
- Quick delete buttons for each entry
- Clean, organized list view

#### **Tab 2: Block Dates**
- Select start and end dates
- Choose block type:
  - **BLOCKED**: General unavailability
  - **MAINTENANCE**: Scheduled maintenance
- Add reason/notes
- Submit to block dates

#### **Tab 3: Set Pricing**
- Select start and end dates
- Enter custom price per night
- Override base room price for selected range
- Perfect for:
  - High season pricing
  - Weekend premiums
  - Holiday rates
  - Promotional discounts

---

## 🔧 How It Works

### Backend API Endpoints

```
POST   /api/calendar/block              - Block dates
GET    /api/calendar/blocks/:roomId     - Get blocked dates
DELETE /api/calendar/block/:id          - Remove block

POST   /api/calendar/price              - Set price override
GET    /api/calendar/prices/:roomId     - Get price overrides
DELETE /api/calendar/price/:id          - Remove price

GET    /api/calendar/availability       - Get availability (public)
```

### Database Tables

**room_availability**
```sql
- id (auto-increment)
- roomId (UUID)
- date (Date)
- isAvailable (Boolean)
- reason (String)
- blockType (String: BLOCKED, MAINTENANCE)
- createdAt, updatedAt
```

**room_pricing**
```sql
- id (auto-increment)
- roomId (UUID)
- date (Date)
- price (Decimal)
- createdAt, updatedAt
```

---

## 📱 User Experience

When users view the booking calendar:

1. **Blocked dates** appear as unavailable (grayed out or marked)
2. **Custom prices** replace base prices for specific dates
3. **Availability checker** respects all calendar settings
4. **Real-time pricing** shows accurate costs

---

## 🎯 Testing the System

### Test Scenario 1: Block Dates
1. Go to Admin Calendar
2. Select a resort and room
3. Click "Block Dates" tab
4. Choose date range (e.g., next week)
5. Select type: MAINTENANCE
6. Add reason: "Pool cleaning"
7. Submit
8. Check "View Calendar" tab - should see new block

### Test Scenario 2: Set Custom Pricing
1. Go to Admin Calendar
2. Select a resort and room
3. Click "Set Pricing" tab
4. Choose date range (e.g., next weekend)
5. Enter price: 3000
6. Submit
7. Check "View Calendar" tab - should see new price

### Test Scenario 3: Delete Entries
1. Go to "View Calendar" tab
2. Click trash icon on any block or price
3. Confirm deletion
4. Entry should disappear

---

## 🎨 Design Features

### Matches Admin Panel Style
- ✅ White background with stone borders
- ✅ Montserrat font (uppercase, tracking-widest)
- ✅ Cormorant font for headings
- ✅ Stone-900 buttons with hover effects
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Clean table layouts
- ✅ Status badges with color coding

### Color Coding
- 🔴 **Red**: Blocked dates, maintenance
- 🟢 **Green**: Price overrides, custom pricing
- ⚫ **Stone**: Default UI elements
- 🔵 **Blue**: Info messages

---

## 🔍 API Response Format

### Block Dates Response
```json
{
  "status": "success",
  "message": "Dates blocked successfully",
  "data": {
    "blockedDates": 7
  }
}
```

### Get Blocked Dates Response
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "roomId": "uuid-here",
      "startDate": "2024-01-15",
      "endDate": "2024-01-21",
      "reason": "Scheduled maintenance",
      "type": "MAINTENANCE"
    }
  ]
}
```

### Set Price Response
```json
{
  "status": "success",
  "message": "Price override set successfully",
  "data": {
    "pricesSet": 14
  }
}
```

---

## 🚨 Troubleshooting

### Backend won't start
```bash
cd backend
npm install
npm run prisma:generate
npm run dev
```

### No calendar data showing
```bash
cd backend
npm run prisma:seed
```

### TypeScript errors
- All fixed! Backend uses proper type handling for route parameters

### Frontend errors
- Make sure backend is running on port 5000
- Check browser console for specific errors

---

## 📈 Future Enhancements

Potential features to add:
- 📊 Visual calendar grid view
- 🔄 Bulk operations (block multiple rooms at once)
- 📧 Email notifications when dates are blocked
- 📱 Mobile app for calendar management
- 🤖 Auto-pricing based on demand
- 📊 Analytics dashboard for pricing optimization

---

## ✅ Checklist

Before testing:
- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] Database seeded with sample data
- [ ] Logged in as admin
- [ ] Calendar page accessible

---

## 🎓 Key Concepts

### Date Blocking
- Prevents users from booking specific dates
- Used for maintenance, private events, or unavailability
- Can be temporary or permanent
- Includes reason for transparency

### Price Overrides
- Replaces base room price for specific dates
- Used for dynamic pricing strategies
- Can increase (high season) or decrease (promotions)
- Automatically applied in booking flow

### Calendar Integration
- Admin sets rules → Database stores → Users see results
- Real-time synchronization
- No manual updates needed
- Automatic conflict prevention

---

## 📞 Support

For issues or questions:
1. Check this guide first
2. Review TROUBLESHOOTING.md
3. Check backend console for errors
4. Check browser console for frontend errors

---

**Built with ❤️ for Edition Hotel Management System**
