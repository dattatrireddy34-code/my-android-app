import express from 'express';
import { register, login, getMe, uploadImage, updateDetails, updatePassword } from '../controllers/auth.js';
import { protect } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.post('/upload-image', protect, upload.single('image'), uploadImage);
router.put('/updatedetails', protect, updateDetails);
router.put('/updatepassword', protect, updatePassword);

export default router;
