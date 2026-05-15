import express from 'express';
import { optimizeFeed } from '../controllers/feed.js';

const router = express.Router();

router.post('/optimize', optimizeFeed);

export default router;
