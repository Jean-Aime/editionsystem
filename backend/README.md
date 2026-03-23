# Edition Hotel Management System - Backend API

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- MySQL running (XAMPP or standalone)
- npm or pnpm package manager

### Installation

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**
- Copy `.env.example` to `.env`
- Update `DATABASE_URL` with your MySQL credentials
- Default: `mysql://root:@localhost:3306/editionsystem`

4. **Create MySQL database:**
```bash
# Open MySQL in XAMPP or command line
CREATE DATABASE editionsystem;
```

5. **Run Prisma migrations:**
```bash
npm run prisma:generate
npm run prisma:migrate
```

6. **Seed the database:**
```bash
npm run prisma:seed
```

7. **Start development server:**
```bash
npm run dev
```

Server will run on: **http://localhost:5000**

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/          # Database & JWT configuration
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Auth, validation, error handling
│   ├── routes/          # API routes
│   ├── services/        # Business logic (future)
│   ├── utils/           # Helper functions (future)
│   └── server.ts        # Entry point
├── prisma/
│   ├── schema.prisma    # Database schema
│   └── seed.ts          # Database seeding
├── .env                 # Environment variables
└── package.json
```

---

## 🔐 Default Credentials

After seeding, use these credentials:

**Admin:**
- Email: `admin@editionsystem.com`
- Password: `admin123`

**Guest:**
- Email: `guest@example.com`
- Password: `guest123`

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update profile (protected)

### Resorts
- `GET /api/resorts` - Get all resorts
- `GET /api/resorts/:slug` - Get resort by slug
- `POST /api/resorts` - Create resort (admin only)
- `PUT /api/resorts/:id` - Update resort (admin only)
- `DELETE /api/resorts/:id` - Delete resort (admin only)

### Bookings
- `GET /api/bookings/availability` - Check room availability
- `POST /api/bookings` - Create booking (protected)
- `GET /api/bookings/my-bookings` - Get user bookings (protected)
- `GET /api/bookings/:id` - Get booking details (protected)
- `GET /api/bookings` - Get all bookings (admin only)
- `PATCH /api/bookings/:id/status` - Update booking status (admin only)

### Payments
- `POST /api/payments/create-intent` - Create Stripe payment intent (protected)
- `POST /api/payments/confirm` - Confirm payment (protected)
- `GET /api/payments/booking/:bookingId` - Get payments by booking (protected)
- `POST /api/payments/:paymentId/refund` - Refund payment (admin only)

---

## 🔧 Available Scripts

```bash
npm run dev          # Start development server with hot reload
npm run build        # Compile TypeScript to JavaScript
npm run start        # Start production server
npm run prisma:generate   # Generate Prisma Client
npm run prisma:migrate    # Run database migrations
npm run prisma:studio     # Open Prisma Studio (DB GUI)
npm run prisma:seed       # Seed database with initial data
```

---

## 🗄️ Database Schema

### Core Models:
- **User** - Authentication & user management
- **GuestProfile** - Guest-specific data
- **StaffProfile** - Staff-specific data
- **Resort** - Hotel/resort properties
- **Room** - Room inventory
- **Booking** - Reservations
- **BookingRoom** - Booking-room relationship
- **Payment** - Payment transactions
- **Charge** - Additional charges (POS)
- **HousekeepingTask** - Housekeeping management
- **MaintenanceRequest** - Maintenance tracking
- **Dining** - Restaurant information
- **Experience** - Activities & experiences
- **Review** - Guest reviews
- **Article** - Blog/journal posts
- **Offer** - Promotions & discounts

---

## 🔒 Authentication

The API uses **JWT (JSON Web Tokens)** for authentication.

**How to authenticate:**

1. Login or register to get a token
2. Include token in requests:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Token expires in:** 7 days (configurable in `.env`)

---

## 🎯 Role-Based Access Control

**Roles:**
- `SUPER_ADMIN` - Full system access
- `ADMIN` - Resort management
- `MANAGER` - Operations management
- `FRONT_DESK` - Check-in/out, bookings
- `HOUSEKEEPING` - Cleaning tasks
- `MAINTENANCE` - Maintenance requests
- `GUEST` - Book rooms, view bookings

---

## 💳 Payment Integration

**Stripe Configuration:**

1. Get API keys from [Stripe Dashboard](https://dashboard.stripe.com)
2. Update `.env`:
```
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_key
```

**Test Cards:**
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`

---

## 🐛 Troubleshooting

**Database connection error:**
```bash
# Make sure MySQL is running in XAMPP
# Check DATABASE_URL in .env
# Verify database exists: CREATE DATABASE editionsystem;
```

**Prisma errors:**
```bash
# Regenerate Prisma Client
npm run prisma:generate

# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

**Port already in use:**
```bash
# Change PORT in .env file
PORT=5001
```

---

## 📚 Next Steps

1. ✅ Backend API is ready
2. 🔄 Connect frontend to backend
3. 🎨 Update frontend to use real API data
4. 💳 Configure Stripe payment gateway
5. 📧 Set up email notifications (SendGrid)
6. 📱 Add SMS notifications (Twilio)
7. 🚀 Deploy to production

---

## 🤝 Support

For issues or questions, contact the development team.

**Happy Coding! 🎉**
