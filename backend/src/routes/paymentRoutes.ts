import { Router } from 'express';
import {
  createPaymentIntent,
  confirmPayment,
  getPaymentsByBooking,
  refundPayment,
} from '../controllers/paymentController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Guest routes
router.post('/create-intent', authenticate, createPaymentIntent);
router.post('/confirm', authenticate, confirmPayment);
router.get('/booking/:bookingId', authenticate, getPaymentsByBooking);

// Admin routes
router.post('/:paymentId/refund', authenticate, authorize('ADMIN', 'SUPER_ADMIN', 'MANAGER'), refundPayment);

export default router;
