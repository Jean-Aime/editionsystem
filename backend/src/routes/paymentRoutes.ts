import { Router } from 'express';
import {
  createPaymentIntent,
  confirmPayment,
  getPaymentsByBooking,
  refundPayment,
} from '../controllers/paymentController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Admin routes - get all payments
router.get('/', authenticate, authorize('ADMIN', 'SUPER_ADMIN', 'MANAGER'), async (req, res) => {
  try {
    const prisma = (await import('../config/database')).default;
    const payments = await prisma.payment.findMany({
      include: {
        booking: {
          select: {
            bookingNumber: true,
            user: {
              select: {
                firstName: true,
                lastName: true,
              }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ status: 'success', results: payments.length, data: { payments } });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to fetch payments' });
  }
});

// Guest routes
router.post('/create-intent', authenticate, createPaymentIntent);
router.post('/confirm', authenticate, confirmPayment);
router.get('/booking/:bookingId', authenticate, getPaymentsByBooking);

// Admin routes
router.post('/:paymentId/refund', authenticate, authorize('ADMIN', 'SUPER_ADMIN', 'MANAGER'), refundPayment);

export default router;
