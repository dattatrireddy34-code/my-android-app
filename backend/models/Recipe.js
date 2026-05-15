import mongoose from 'mongoose';

const recipeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  cow: {
    type: mongoose.Schema.ObjectId,
    ref: 'Cow',
    required: true,
  },
  targetYield: {
    type: Number,
    required: true,
  },
  ingredients: [
    {
      ingredient: {
        type: mongoose.Schema.ObjectId,
        ref: 'Ingredient',
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
      },
    }
  ],
  totalWeight: {
    type: Number,
    required: true,
  },
  totalCost: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Recipe = mongoose.model('Recipe', recipeSchema);

export default Recipe;
