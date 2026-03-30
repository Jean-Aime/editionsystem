import { Router } from 'express';
import {
  getAllExperiences,
  getExperiencesByResort,
  getExperienceById,
  createExperience,
  updateExperience,
  deleteExperience,
} from '../controllers/experienceController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/resort/:resortId', getExperiencesByResort);
router.get('/:id', getExperienceById);

// Admin routes
router.get('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), getAllExperiences);
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), createExperience);
router.put('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), updateExperience);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteExperience);

export default router;
