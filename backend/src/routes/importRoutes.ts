import express from 'express';
import { authenticate, authorize } from '../middleware/auth';
import { importDatabase, getDatabaseStatus } from '../controllers/importController';

const router = express.Router();

// Protected routes - admin only
router.post('/import', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), importDatabase);
router.get('/status', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), getDatabaseStatus);

export default router;
