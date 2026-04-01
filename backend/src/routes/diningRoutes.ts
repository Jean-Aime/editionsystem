import express from 'express';
import {
  getDiningByResort,
  getAllDining,
  getDiningById,
  createDining,
  updateDining,
  deleteDining,
} from '../controllers/diningController';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

// Public routes
router.get('/resort/:resortId', getDiningByResort);
router.get('/', getAllDining); // Public - fetch all active dining options
router.get('/:id', getDiningById);

// Admin routes
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), createDining);
router.put('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), updateDining);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteDining);

export default router;
