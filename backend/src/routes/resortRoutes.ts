import { Router } from 'express';
import {
  getAllResorts,
  getResortBySlug,
  createResort,
  updateResort,
  deleteResort,
} from '../controllers/resortController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', getAllResorts);
router.get('/:slug', getResortBySlug);

// Protected routes (Admin only)
router.post('/', authenticate, authorize('ADMIN', 'SUPER_ADMIN'), createResort);
router.put('/:id', authenticate, authorize('ADMIN', 'SUPER_ADMIN'), updateResort);
router.delete('/:id', authenticate, authorize('ADMIN', 'SUPER_ADMIN'), deleteResort);

export default router;
