import { Router } from 'express';
import {
  checkAvailability,
  createBooking,
  getMyBookings,
  getBookingById,
  updateBookingStatus,
  getAllBookings,
} from '../controllers/bookingController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Public route
router.get('/availability', checkAvailability);

// Guest routes
router.post('/', authenticate, createBooking);
router.get('/my-bookings', authenticate, getMyBookings);

// Admin routes - MUST come before /:id to avoid conflicts
router.get('/all', authenticate, authorize('ADMIN', 'SUPER_ADMIN', 'MANAGER', 'FRONT_DESK'), getAllBookings);
router.patch('/:id/status', authenticate, authorize('ADMIN', 'SUPER_ADMIN', 'MANAGER', 'FRONT_DESK'), updateBookingStatus);

// Specific booking by ID - MUST come last
router.get('/:id', authenticate, getBookingById);

export default router;
