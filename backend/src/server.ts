import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import path from 'path';
import { isDatabaseConnected } from './config/database';
import { errorHandler, notFound } from './middleware/errorHandler';

// Import routes
import authRoutes from './routes/authRoutes';
import resortRoutes from './routes/resortRoutes';
import bookingRoutes from './routes/bookingRoutes';
import availabilityRoutes from './routes/availabilityRoutes';
import paymentRoutes from './routes/paymentRoutes';
import userRoutes from './routes/userRoutes';
import calendarRoutes from './routes/calendarRoutes';
import dashboardRoutes from './routes/dashboardRoutes';
import uploadRoutes from './routes/uploadRoutes';
import roomRoutes from './routes/roomRoutes';
import resortPricingRoutes from './routes/resortPricingNew.routes';
import experienceRoutes from './routes/experienceRoutes';
import diningRoutes from './routes/diningRoutes';
import accommodationRoutes from './routes/accommodationRoutes';
import diningPageContentRoutes from './routes/diningPageContentRoutes';
import accommodationPageContentRoutes from './routes/accommodationPageContentRoutes';

// Load environment variables
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5000;

// ============================================
// MIDDLEWARE
// ============================================

// CORS configuration
const allowedOrigins = [
  'http://localhost:5173',
  'https://mpho-editions.com',
  'https://www.mpho-editions.com',
  process.env.FRONTEND_URL
].filter(Boolean);

console.log('🔒 CORS allowed origins:', allowedOrigins);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    console.log('🌐 Request from origin:', origin);
    
    if (allowedOrigins.includes(origin)) {
      console.log('✅ CORS allowed for:', origin);
      callback(null, true);
    } else {
      console.log('❌ CORS blocked for:', origin);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
  // Log all requests
  app.use((req, res, next) => {
    console.log(`📥 ${req.method} ${req.path}`);
    next();
  });
}

// ============================================
// ROUTES
// ============================================

app.get('/api/health', (_req, res) => {
  const dbStatus = isDatabaseConnected();
  const statusCode = dbStatus ? 200 : 503;
  res.status(statusCode).json({
    status: dbStatus ? 'success' : 'degraded',
    message: dbStatus
      ? 'Edition Hotel Management System API is running'
      : 'API is running but database is unavailable',
    database: dbStatus ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/resorts', resortRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/availability', availabilityRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/users', userRoutes);
app.use('/api/calendar', calendarRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/resort-pricing', resortPricingRoutes);
app.use('/api/experiences', experienceRoutes);
app.use('/api/dining', diningRoutes);
app.use('/api/accommodations', accommodationRoutes);
app.use('/api/dining-page-content', diningPageContentRoutes);
app.use('/api/accommodation-page-content', accommodationPageContentRoutes);

// ============================================
// ERROR HANDLING
// ============================================

app.use(notFound);
app.use(errorHandler);

// ============================================
// START SERVER
// ============================================

const startServer = (port: number | string) => {
  const server = app.listen(port, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   🏨  EDITION HOTEL MANAGEMENT SYSTEM API                ║
║                                                           ║
║   Server running on: http://localhost:${port}              ║
║   Environment: ${process.env.NODE_ENV || 'development'}                      ║
║   Database: PostgreSQL (Prisma ORM)                      ║
║                                                           ║
║   API Endpoints:                                         ║
║   • GET  /api/health                                     ║
║   • POST /api/auth/register                              ║
║   • POST /api/auth/login                                 ║
║   • GET  /api/resorts                                    ║
║   • GET  /api/bookings/availability                      ║
║   • GET  /api/dashboard/stats                            ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
    `);
    
    if (port != PORT) {
      console.log(`\n⚠️  WARNING: Default port ${PORT} was in use.`);
      console.log(`✅  Successfully bound to alternate port ${port} instead.`);
      console.log(`👉  Please ensure your frontend .env file has VITE_API_URL=http://localhost:${port}\n`);
    }
  });

  server.on('error', (err: any) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`❌ Port ${port} is in use, trying port ${Number(port) + 1}...`);
      startServer(Number(port) + 1);
    } else {
      console.error('Server error:', err);
    }
  });
};

startServer(PORT);

export default app;
