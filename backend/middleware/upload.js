import dotenv from 'dotenv';
dotenv.config();

import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';

let cloudinaryConfig = {};
if (process.env.CLOUDINARY_URL) {
  try {
    const url = process.env.CLOUDINARY_URL;
    const parts = url.split('://')[1].split('@');
    const credentials = parts[0].split(':');
    const cloudName = parts[1];
    
    cloudinaryConfig = {
      cloud_name: cloudName,
      api_key: credentials[0],
      api_secret: credentials[1]
    };
    console.log('Cloudinary Configured for:', cloudName);
  } catch (err) {
    console.error('Failed to parse CLOUDINARY_URL:', err.message);
  }
}

cloudinary.config(cloudinaryConfig);

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'pashu_ahar',
    allowed_formats: ['jpg', 'png', 'jpeg'],
    transformation: [{ width: 500, height: 500, crop: 'limit' }]
  },
});

const upload = multer({ storage: storage });

export default upload;
