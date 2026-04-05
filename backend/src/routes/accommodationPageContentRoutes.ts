import express from 'express';
import {
  getAccommodationPageContent,
  getAccommodationPageContentById,
  createAccommodationPageContent,
  updateAccommodationPageContent,
  deleteAccommodationPageContent,
} from '../controllers/accommodationPageContentController';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

// Public routes
router.get('/', getAccommodationPageContent);
router.get('/resort/:resortId', getAccommodationPageContent);
router.get('/:id', getAccommodationPageContentById);

// Protected routes (admin only)
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), createAccommodationPageContent);
router.put('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), updateAccommodationPageContent);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteAccommodationPageContent);

export default router;
