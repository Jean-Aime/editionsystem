import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';

// Validate Cloudinary credentials
const validateCloudinaryConfig = () => {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  
  const missing = [];
  if (!CLOUDINARY_CLOUD_NAME) missing.push('CLOUDINARY_CLOUD_NAME');
  if (!CLOUDINARY_API_KEY) missing.push('CLOUDINARY_API_KEY');
  if (!CLOUDINARY_API_SECRET) missing.push('CLOUDINARY_API_SECRET');
  
  if (missing.length > 0) {
    console.error('❌ Missing Cloudinary environment variables:', missing.join(', '));
    console.error('⚠️  Image uploads will fail. Please configure Cloudinary credentials in .env file');
    return false;
  }
  
  console.log('✅ Cloudinary configuration validated');
  console.log(`   Cloud Name: ${CLOUDINARY_CLOUD_NAME}`);
  console.log(`   API Key: ${CLOUDINARY_API_KEY?.substring(0, 8)}...`);
  return true;
};

// Validate configuration on startup
const isConfigured = validateCloudinaryConfig();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Export configuration status
export const isCloudinaryConfigured = isConfigured;

// Create Cloudinary storage for images
const imageStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    return {
      folder: 'editionsystem/resorts/images',
      allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
      transformation: [{ width: 1920, height: 1080, crop: 'limit' }],
      public_id: `resort-image-${Date.now()}-${Math.round(Math.random() * 1E9)}`,
      resource_type: 'image',
    };
  },
});

// Create Cloudinary storage for media (videos, GIFs, etc.)
const mediaStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    // Determine resource type based on file mimetype
    let resourceType: 'image' | 'video' | 'raw' = 'image';
    let folder = 'editionsystem/resorts/media';
    
    if (file.mimetype.startsWith('video/')) {
      resourceType = 'video';
      folder = 'editionsystem/resorts/videos';
    } else if (file.mimetype === 'image/gif') {
      resourceType = 'image';
      folder = 'editionsystem/resorts/gifs';
    }
    
    return {
      folder: folder,
      allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'mp4', 'mov', 'avi', 'webm'],
      public_id: `resort-media-${Date.now()}-${Math.round(Math.random() * 1E9)}`,
      resource_type: resourceType,
    };
  },
});

const imageFileFilter = (req: any, file: any, cb: any) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only image files are allowed (jpeg, jpg, png, gif, webp)'));
  }
};

const mediaFileFilter = (req: any, file: any, cb: any) => {
  const allowedImageTypes = /jpeg|jpg|png|gif|webp/;
  const allowedVideoTypes = /mp4|mov|avi|webm/;
  const isImage = allowedImageTypes.test(file.mimetype);
  const isVideo = allowedVideoTypes.test(file.mimetype);

  if (isImage || isVideo) {
    return cb(null, true);
  } else {
    cb(new Error('Only image and video files are allowed (jpeg, jpg, png, gif, webp, mp4, mov, avi, webm)'));
  }
};

// Image upload (existing - for backward compatibility)
export const uploadToCloudinary = multer({
  storage: imageStorage,
  limits: {
    fileSize: 20 * 1024 * 1024, // 20MB limit for images
  },
  fileFilter: imageFileFilter,
});

// Media upload (images, videos, GIFs)
export const uploadMedia = multer({
  storage: mediaStorage,
  limits: {
    fileSize: 200 * 1024 * 1024, // 200MB limit for media/videos
  },
  fileFilter: mediaFileFilter,
});

export default cloudinary;
