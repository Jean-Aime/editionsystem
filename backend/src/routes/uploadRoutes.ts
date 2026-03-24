import express, { Request, Response, NextFunction } from 'express';
import { uploadImage, uploadMultipleImages } from '../controllers/uploadController';
import { uploadResortImage, uploadMultipleImages as uploadMiddleware } from '../middleware/upload';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

// Error handler for multer
const handleMulterError = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Multer error:', err);
  if (err) {
    return res.status(400).json({
      status: 'error',
      message: err.message || 'File upload failed'
    });
  }
  next();
};

router.post(
  '/image',
  authenticate,
  authorize('SUPER_ADMIN', 'ADMIN'),
  (req, res, next) => {
    uploadResortImage.single('image')(req, res, (err) => {
      if (err) {
        console.error('Multer single image error:', err);
        return res.status(400).json({
          status: 'error',
          message: err.message || 'Image upload failed'
        });
      }
      next();
    });
  },
  uploadImage
);

router.post(
  '/images',
  authenticate,
  authorize('SUPER_ADMIN', 'ADMIN'),
  (req, res, next) => {
    uploadMiddleware.array('images', 10)(req, res, (err) => {
      if (err) {
        console.error('Multer multiple images error:', err);
        return res.status(400).json({
          status: 'error',
          message: err.message || 'Images upload failed'
        });
      }
      next();
    });
  },
  uploadMultipleImages
);

export default router;
