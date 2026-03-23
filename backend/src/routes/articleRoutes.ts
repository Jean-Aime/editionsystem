import express from 'express';
import { authenticate, authorize } from '../middleware/auth';
import {
  getAllArticles,
  getArticleBySlug,
  createArticle,
  updateArticle,
  deleteArticle,
} from '../controllers/articleController';

const router = express.Router();

// Public routes
router.get('/', getAllArticles);
router.get('/:slug', getArticleBySlug);

// Protected routes (admin only)
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'), createArticle);
router.put('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN', 'MANAGER'), updateArticle);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), deleteArticle);

export default router;
