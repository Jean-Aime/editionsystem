import express from 'express';
import {
  getRoomPricing,
  createPricing,
  updatePricing,
  deletePricing,
  calculatePrice,
  getPricingCalendar,
} from '../controllers/pricingController';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

// Public route - calculate price for date range
router.get('/rooms/:roomId/calculate', calculatePrice);

// Admin routes - manage pricing
router.get(
  '/rooms/:roomId',
  authenticate,
  authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'),
  getRoomPricing
);

router.get(
  '/rooms/:roomId/calendar',
  authenticate,
  authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'),
  getPricingCalendar
);

router.post(
  '/rooms/:roomId',
  authenticate,
  authorize('SUPER_ADMIN', 'ADMIN'),
  createPricing
);

router.put(
  '/:id',
  authenticate,
  authorize('SUPER_ADMIN', 'ADMIN'),
  updatePricing
);

router.delete(
  '/:id',
  authenticate,
  authorize('SUPER_ADMIN', 'ADMIN'),
  deletePricing
);

export default router;
