# Calendar Management System

## Overview

The Edition Hotel Management System now includes a comprehensive calendar management feature that allows administrators to control what users see when booking rooms.

---

## How It Works

### For ADMIN (Backend Control)

Admins can access the **Calendar Management** page from the admin panel sidebar.

#### Features:

1. **Block Dates**
   - Select a room
   - Choose date range
   - Select block type:
     - `BLOCKED` - Room unavailable for booking
     - `MAINTENANCE` - Room under maintenance
   - Add reason (optional)
   - Users will see these dates as unavailable (grayed out)

2. **Set Custom Pricing**
   - Select a room
   - Choose date range
   - Set custom price per night
   - Override base room price for specific dates
   - Users will see the custom price on the calendar

3. **View Calendar**
   - See all blocked dates
   - See all price overrides
   - Remove blocks or price overrides

---

### For USERS (Frontend Booking)

Users see a beautiful dual-month calendar when booking:

#### What Users See:

- **Available Dates** (White background)
  - Clickable dates
  - Shows price per night
  - Can be selected for booking

- **Unavailable Dates** (Gray background)
  - Dates blocked by admin
  - Dates under maintenance
  - Already booked dates
  - Past dates

- **Selected Dates** (Orange background)
  - Check-in date
  - Check-out date
  - Date range highlighted

- **Pricing**
  - Base room price (default)
  - Custom prices set by admin
  - Weekend vs weekday pricing

---

## Database Schema

### New Tables:

#### `room_availability`
```sql
- id (auto increment)
- roomId (foreign key to rooms)
- date (specific date)
- isAvailable (boolean)
- reason (text - why blocked)
- blockType (BLOCKED or MAINTENANCE)
```

#### `room_pricing`
```sql
- id (auto increment)
- roomId (foreign key to rooms)
- date (specific date)
- price (decimal - custom price)
```

---

## API Endpoints

### Admin Endpoints (Protected)

**Block Dates:**
```
POST /api/calendar/block
Body: { roomId, startDate, endDate, reason, type }
```

**Get Blocked Dates:**
```
GET /api/calendar/blocks/:roomId
```

**Delete Block:**
```
DELETE /api/calendar/block/:id
```

**Set Price Override:**
```
POST /api/calendar/price
Body: { roomId, startDate, endDate, price }
```

**Get Price Overrides:**
```
GET /api/calendar/prices/:roomId
```

**Delete Price Override:**
```
DELETE /api/calendar/price/:id
```

### Public Endpoint

**Get Room Availability (for users):**
```
GET /api/calendar/availability?roomId=X&startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
Returns: { availability, pricing, basePrice }
```

---

## User Booking Flow

1. **Browse Resorts** → User visits homepage and browses resorts
2. **Select Resort** → User clicks on a resort
3. **Start Booking** → User clicks "Book Now" button
4. **Select Dates** → Beautiful calendar shows:
   - Available dates with prices
   - Blocked dates (grayed out)
   - Custom pricing set by admin
5. **Select Rooms** → Choose from available rooms
6. **Enter Details** → Fill in guest information
7. **Confirm Booking** → Complete booking and payment

---

## Admin Workflow

### Blocking Dates for Maintenance

1. Go to **Admin Panel** → **Calendar**
2. Select Resort
3. Select Room
4. Click **Block Dates** tab
5. Choose date range
6. Select "MAINTENANCE" type
7. Add reason: "Room renovation"
8. Click "Block Dates"
9. ✅ Users can no longer book this room for those dates

### Setting Holiday Pricing

1. Go to **Admin Panel** → **Calendar**
2. Select Resort
3. Select Room
4. Click **Set Pricing** tab
5. Choose date range (e.g., Dec 20 - Jan 5)
6. Enter price: $2500
7. Click "Set Custom Price"
8. ✅ Users see $2500/night for those dates instead of base price

---

## Routes

### User Routes:
- `/booking/:slug` - Booking flow with calendar
- `/booking-confirmation/:id` - Booking confirmation
- `/my-bookings` - View user's bookings

### Admin Routes:
- `/admin/calendar` - Calendar management
- `/admin/bookings` - Manage all bookings
- `/admin/resorts` - Manage resorts and rooms

---

## Setup Instructions

### 1. Run Database Migration

```bash
cd backend
npm run prisma:generate
npm run prisma:migrate
```

This will create the new `room_availability` and `room_pricing` tables.

### 2. Start Backend

```bash
cd backend
npm run dev
```

### 3. Start Frontend

```bash
npm run dev
```

### 4. Access Admin Panel

- URL: `http://localhost:5173/admin`
- Login with admin credentials
- Navigate to **Calendar** in sidebar

---

## Example Use Cases

### Use Case 1: Block Room for Private Event

**Scenario:** VIP guest books entire villa for 1 week

**Admin Action:**
1. Go to Calendar Management
2. Select the villa
3. Block dates: June 1-7
4. Type: BLOCKED
5. Reason: "Private VIP booking"

**Result:** Other users cannot book this villa for June 1-7

---

### Use Case 2: Set Peak Season Pricing

**Scenario:** Christmas/New Year peak season

**Admin Action:**
1. Go to Calendar Management
2. Select all rooms (repeat for each)
3. Set custom price: Dec 20 - Jan 5
4. Price: $3000/night

**Result:** Users see $3000/night for peak season dates

---

### Use Case 3: Maintenance Schedule

**Scenario:** Annual room maintenance

**Admin Action:**
1. Go to Calendar Management
2. Select room
3. Block dates: March 1-15
4. Type: MAINTENANCE
5. Reason: "Annual deep cleaning and repairs"

**Result:** Room unavailable for 2 weeks, users see it's under maintenance

---

## Testing

### Test Admin Calendar Management:

1. Login as admin
2. Go to `/admin/calendar`
3. Select a resort and room
4. Block some dates
5. Set custom pricing for other dates
6. View the calendar to confirm

### Test User Booking:

1. Logout from admin
2. Go to homepage
3. Click on a resort
4. Click "Book Now"
5. Try to select blocked dates (should be grayed out)
6. Select available dates
7. See custom pricing if set
8. Complete booking

---

## Future Enhancements

- [ ] Bulk block multiple rooms at once
- [ ] Seasonal pricing templates
- [ ] Visual calendar grid view for all rooms
- [ ] Export blocked dates to CSV
- [ ] Email notifications when dates are blocked
- [ ] Recurring maintenance schedules
- [ ] Dynamic pricing based on occupancy

---

## Troubleshooting

**Issue:** Blocked dates not showing for users

**Solution:** 
- Check if room ID is correct
- Verify dates are in the future
- Check database entries in `room_availability` table

**Issue:** Custom pricing not displaying

**Solution:**
- Verify price override exists in `room_pricing` table
- Check date format is correct
- Ensure room ID matches

**Issue:** Cannot delete blocks

**Solution:**
- Check admin permissions
- Verify block ID exists
- Check database connection

---

## Summary

✅ **Admin Controls:**
- Block dates for any reason
- Set custom pricing for date ranges
- View and manage all calendar settings

✅ **User Experience:**
- Beautiful dual-month calendar
- See real-time availability
- See custom pricing
- Cannot book blocked dates

✅ **Database:**
- Two new tables for availability and pricing
- Efficient date-based queries
- Easy to manage and scale

---

**Built with ❤️ for Edition Hotel Management System**
