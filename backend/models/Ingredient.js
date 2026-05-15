import mongoose from 'mongoose';

const ingredientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    unique: true,
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['Fodder', 'Concentrate', 'Supplement'],
  },
  dm: {
    type: Number,
    required: [true, 'Please add Dry Matter percentage'],
  },
  cp: {
    type: Number,
    required: [true, 'Please add Crude Protein percentage'],
  },
  icon: {
    type: String,
    default: 'leaf',
  },
  basePrice: {
    type: Number,
    default: 0,
  },
});

const Ingredient = mongoose.model('Ingredient', ingredientSchema);

export default Ingredient;
