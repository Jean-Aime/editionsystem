import express from 'express';
import { authenticate, authorize } from '../middleware/auth';
import {
  setResortPrice,
  getResortPriceCalendar,
  getAllResortPrices
} from '../controllers/resortPricingNew.controller';

const router = express.Router();

// Admin routes - set resort prices
router.post(
  '/set',
  authenticate,
  authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'),
  setResortPrice
);

// Admin routes - get all prices for a resort
router.get(
  '/:resortId/all',
  authenticate,
  authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'),
  getAllResortPrices
);

// Public route - get resort price calendar
router.get('/:resortId/calendar', getResortPriceCalendar);

export default router;
