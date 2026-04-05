import { Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler';

export const uploadImage = async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('Single image upload request received');
    console.log('File:', req.file);
    
    if (!req.file) {
      console.error('No file in request');
      throw new AppError('No file uploaded', 400);
    }

    // Cloudinary stores the URL in req.file.path
    const imageUrl = (req.file as any).path || req.file.filename;

    console.log('Single image upload successful:', imageUrl);

    res.status(200).json({
      status: 'success',
      data: {
        url: imageUrl,
        filename: req.file.filename,
        size: req.file.size,
        mimetype: req.file.mimetype
      }
    });
  } catch (error) {
    console.error('Single image upload error:', error);
    if (error instanceof AppError) {
      throw error;
    }
    throw new AppError('Failed to upload image', 500);
  }
};

export const uploadMultipleImages = async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('Upload request received');
    console.log('Files:', req.files);
    console.log('Body:', req.body);
    
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
      console.error('No files in request');
      throw new AppError('No files uploaded', 400);
    }

    const imageUrls = req.files.map((file: any) => ({
      url: file.path || file.filename, // Cloudinary stores URL in file.path
      filename: file.filename,
      size: file.size,
      mimetype: file.mimetype
    }));

    console.log('Upload successful:', imageUrls);

    res.status(200).json({
      status: 'success',
      data: {
        images: imageUrls
      }
    });
  } catch (error) {
    console.error('Upload error:', error);
    if (error instanceof AppError) {
      throw error;
    }
    throw new AppError('Failed to upload images', 500);
  }
};
