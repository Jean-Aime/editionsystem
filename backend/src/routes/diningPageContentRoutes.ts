import express from 'express';
import {
  getAllDiningPageContent,
  getAllDiningPageContentAdmin,
  getDiningPageContentById,
  createDiningPageContent,
  updateDiningPageContent,
  deleteDiningPageContent,
  reorderDiningPageContent,
} from '../controllers/diningPageContentController';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

// Public routes
router.get('/', getAllDiningPageContent);

// Admin routes (protected)
router.get('/admin', authenticate, authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'), getAllDiningPageContentAdmin);
router.get('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'), getDiningPageContentById);
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), createDiningPageContent);
router.put('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), updateDiningPageContent);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteDiningPageContent);
router.post('/reorder', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), reorderDiningPageContent);

export default router;
