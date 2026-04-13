import { Router } from 'express';
import {
  checkAvailability,
  createBooking,
  getMyBookings,
  getBookingById,
  updateBookingStatus,
  getAllBookings,
  createGuestBooking,
  getBookingConfirmation,
  deleteBooking,
} from '../controllers/bookingController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/availability', checkAvailability);
router.post('/guest', createGuestBooking);
router.get('/:id/confirmation', getBookingConfirmation);

// Guest routes
router.get('/my-bookings', authenticate, getMyBookings);
router.post('/', authenticate, createBooking);

// Admin routes - Get all bookings
router.get('/admin/all', authenticate, authorize('ADMIN', 'SUPER_ADMIN', 'MANAGER', 'FRONT_DESK'), getAllBookings);
router.patch('/:id/status', authenticate, authorize('ADMIN', 'SUPER_ADMIN', 'MANAGER', 'FRONT_DESK'), updateBookingStatus);

// Specific booking by ID - MUST come last
router.get('/:id', authenticate, getBookingById);
router.delete('/:id', authenticate, authorize('ADMIN', 'SUPER_ADMIN', 'MANAGER'), deleteBooking);

export default router;
