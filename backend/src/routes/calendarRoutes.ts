import express from 'express';
import { authenticate, authorize } from '../middleware/auth';
import {
  blockDates,
  getBlockedDates,
  deleteBlock,
  setPriceOverride,
  getPriceOverrides,
  deletePriceOverride,
  getRoomAvailability
} from '../controllers/calendarController';

const router = express.Router();

// Admin routes - require authentication and authorization
router.post('/block', authenticate, authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'), blockDates);
router.get('/blocks/:roomId', authenticate, authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'), getBlockedDates);
router.delete('/block/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'), deleteBlock);

router.post('/price', authenticate, authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'), setPriceOverride);
router.get('/prices/:roomId', authenticate, authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'), getPriceOverrides);
router.delete('/price/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'), deletePriceOverride);

// Public route - for users to check availability
router.get('/availability', getRoomAvailability);

export default router;
