import express from 'express';
import { protect } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// @desc    Upload an image and get URL
// @route   POST /api/upload
// @access  Private
router.post('/', protect, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'Please upload a file' });
  }

  res.status(200).json({
    success: true,
    data: req.file.path, // Cloudinary URL
  });
});

export default router;
