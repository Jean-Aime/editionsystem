import express from 'express';
import { getDashboardStats } from '../controllers/dashboardController';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

router.use(authenticate);
router.use(authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'));

router.get('/stats', getDashboardStats);

export default router;
