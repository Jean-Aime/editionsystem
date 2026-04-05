import express from 'express';
import { authenticate, authorize } from '../middleware/auth';
import {
  getResortPricingCalendar,
  setResortPricing
} from '../controllers/resortPricingController';

const router = express.Router();

// Public route - get resort price calendar
router.get('/:resortId/calendar', getResortPricingCalendar);

// Protected route - set resort pricing (admin only)
router.post('/set', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), setResortPricing);

export default router;
