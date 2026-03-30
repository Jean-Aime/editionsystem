import express from 'express';
import { authenticate, authorize } from '../middleware/auth';
import {
  getResortPricingCalendar
} from '../controllers/resortPricingController';

const router = express.Router();

// Public route - get resort price calendar
router.get('/:resortId/calendar', getResortPricingCalendar);

export default router;
