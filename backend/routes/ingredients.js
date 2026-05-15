import express from 'express';
import {
  getIngredients,
  updateIngredientPrice
} from '../controllers/ingredient.js';

import { protect } from '../middleware/auth.js';

const router = express.Router();

// Apply protection to all routes
router.use(protect);

router.get('/', getIngredients);
router.post('/:id/price', updateIngredientPrice);

export default router;
