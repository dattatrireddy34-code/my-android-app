import express from 'express';
import {
  getCows,
  getCow,
  createCow,
  updateCow,
  deleteCow,
} from '../controllers/cow.js';

import { protect } from '../middleware/auth.js';

const router = express.Router();

// Apply protection to all routes
router.use(protect);

router
  .route('/')
  .get(getCows)
  .post(createCow);

router
  .route('/:id')
  .get(getCow)
  .put(updateCow)
  .delete(deleteCow);

export default router;
