import express from 'express';
import {
  getAccommodationsByResort,
  getAllAccommodations,
  getAccommodationById,
  createAccommodation,
  updateAccommodation,
  deleteAccommodation,
} from '../controllers/accommodationController';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

// Public routes
router.get('/resort/:resortId', getAccommodationsByResort);
router.get('/', getAllAccommodations); // Public - fetch all active accommodations
router.get('/:id', getAccommodationById);

// Admin routes
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), createAccommodation);
router.put('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), updateAccommodation);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteAccommodation);

export default router;
