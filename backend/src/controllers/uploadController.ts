import { Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler';
import { isCloudinaryConfigured } from '../config/cloudinary';

export const uploadImage = async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('📤 Single image upload request received');
    console.log('   File:', req.file ? `${req.file.originalname} (${req.file.size} bytes)` : 'No file');
    console.log('   Cloudinary configured:', isCloudinaryConfigured);
    
    // Check if Cloudinary is configured
    if (!isCloudinaryConfigured) {
      console.error('❌ Cloudinary not configured - missing environment variables');
      throw new AppError('Image upload service is not configured. Please contact administrator.', 500);
    }
    
    if (!req.file) {
      console.error('❌ No file in request');
      throw new AppError('No file uploaded', 400);
    }

    // Cloudinary stores the URL in req.file.path
    const imageUrl = (req.file as any).path || req.file.filename;

    if (!imageUrl) {
      console.error('❌ No URL returned from Cloudinary');
      console.error('   File object:', JSON.stringify(req.file, null, 2));
      throw new AppError('Failed to get image URL from upload service', 500);
    }

    console.log('✅ Single image upload successful:', imageUrl);

    res.status(200).json({
      status: 'success',
      data: {
        url: imageUrl,
        filename: req.file.filename,
        size: req.file.size,
        mimetype: req.file.mimetype
      }
    });
  } catch (error: any) {
    console.error('❌ Single image upload error:', error);
    console.error('   Error message:', error.message);
    console.error('   Error stack:', error.stack);
    
    if (error instanceof AppError) {
      throw error;
    }
    
    // Provide more specific error message
    const errorMessage = error.message || 'Failed to upload image';
    throw new AppError(`Image upload failed: ${errorMessage}`, 500);
  }
};

export const uploadMultipleImages = async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('📤 Multiple images upload request received');
    console.log('   Files:', req.files ? `${(req.files as any[]).length} files` : 'No files');
    console.log('   Cloudinary configured:', isCloudinaryConfigured);
    
    // Check if Cloudinary is configured
    if (!isCloudinaryConfigured) {
      console.error('❌ Cloudinary not configured - missing environment variables');
      throw new AppError('Image upload service is not configured. Please contact administrator.', 500);
    }
    
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
      console.error('❌ No files in request');
      throw new AppError('No files uploaded', 400);
    }

    const imageUrls = req.files.map((file: any) => {
      const url = file.path || file.filename;
      if (!url) {
        console.error('❌ No URL for file:', file.originalname);
      }
      return {
        url: url, // Cloudinary stores URL in file.path
        filename: file.filename,
        size: file.size,
        mimetype: file.mimetype
      };
    });

    console.log('✅ Multiple images upload successful:', imageUrls.length, 'images');

    res.status(200).json({
      status: 'success',
      data: {
        images: imageUrls
      }
    });
  } catch (error: any) {
    console.error('❌ Multiple images upload error:', error);
    console.error('   Error message:', error.message);
    console.error('   Error stack:', error.stack);
    
    if (error instanceof AppError) {
      throw error;
    }
    
    // Provide more specific error message
    const errorMessage = error.message || 'Failed to upload images';
    throw new AppError(`Images upload failed: ${errorMessage}`, 500);
  }
};

export const uploadMediaFile = async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('📤 Media file upload request received');
    console.log('   File:', req.file ? `${req.file.originalname} (${req.file.size} bytes, ${req.file.mimetype})` : 'No file');
    console.log('   Cloudinary configured:', isCloudinaryConfigured);
    
    // Check if Cloudinary is configured
    if (!isCloudinaryConfigured) {
      console.error('❌ Cloudinary not configured - missing environment variables');
      throw new AppError('Media upload service is not configured. Please contact administrator.', 500);
    }
    
    if (!req.file) {
      console.error('❌ No file in request');
      throw new AppError('No file uploaded', 400);
    }

    // Cloudinary stores the URL in req.file.path
    const mediaUrl = (req.file as any).path || req.file.filename;

    if (!mediaUrl) {
      console.error('❌ No URL returned from Cloudinary');
      console.error('   File object:', JSON.stringify(req.file, null, 2));
      throw new AppError('Failed to get media URL from upload service', 500);
    }

    // Determine media type
    const isVideo = req.file.mimetype.startsWith('video/');
    const isGif = req.file.mimetype === 'image/gif';
    const mediaType = isVideo ? 'video' : isGif ? 'gif' : 'image';

    console.log('✅ Media file upload successful:', mediaUrl);
    console.log('   Media type:', mediaType);

    res.status(200).json({
      status: 'success',
      data: {
        url: mediaUrl,
        filename: req.file.filename,
        size: req.file.size,
        mimetype: req.file.mimetype,
        mediaType: mediaType
      }
    });
  } catch (error: any) {
    console.error('❌ Media file upload error:', error);
    console.error('   Error message:', error.message);
    console.error('   Error stack:', error.stack);
    
    if (error instanceof AppError) {
      throw error;
    }
    
    // Provide more specific error message
    const errorMessage = error.message || 'Failed to upload media';
    throw new AppError(`Media upload failed: ${errorMessage}`, 500);
  }
};
