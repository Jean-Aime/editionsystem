import express, { Request, Response, NextFunction } from 'express';
import { uploadImage, uploadMultipleImages, uploadMediaFile } from '../controllers/uploadController';
import { uploadResortImage, uploadMultipleImages as uploadMiddleware } from '../middleware/upload';
import { uploadMedia } from '../config/cloudinary';
import { authenticate, authorize, AuthRequest } from '../middleware/auth';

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
  (req: AuthRequest, res, next) => {
    console.log('📤 Upload route /image hit');
    console.log('   User:', req.user?.email);
    console.log('   Content-Type:', req.headers['content-type']);
    
    uploadResortImage.single('image')(req, res, (err) => {
      if (err) {
        console.error('❌ Multer single image error:', err);
        console.error('   Error name:', err.name);
        console.error('   Error message:', err.message);
        console.error('   Error code:', err.code);
        
        return res.status(400).json({
          status: 'error',
          message: err.message || 'Image upload failed',
          details: process.env.NODE_ENV === 'development' ? err.toString() : undefined
        });
      }
      console.log('✅ Multer middleware passed, file:', req.file?.originalname);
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

// Media upload route (videos, GIFs, etc.)
router.post(
  '/media',
  authenticate,
  authorize('SUPER_ADMIN', 'ADMIN'),
  (req: AuthRequest, res, next) => {
    console.log('📤 Upload route /media hit');
    console.log('   User:', req.user?.email);
    console.log('   Content-Type:', req.headers['content-type']);
    
    uploadMedia.single('media')(req, res, (err) => {
      if (err) {
        console.error('❌ Multer media upload error:', err);
        console.error('   Error name:', err.name);
        console.error('   Error message:', err.message);
        console.error('   Error code:', err.code);
        
        return res.status(400).json({
          status: 'error',
          message: err.message || 'Media upload failed',
          details: process.env.NODE_ENV === 'development' ? err.toString() : undefined
        });
      }
      console.log('✅ Multer media middleware passed, file:', req.file?.originalname);
      next();
    });
  },
  uploadMediaFile
);

export default router;
