import mongoose from 'mongoose';

const userPriceSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  ingredient: {
    type: mongoose.Schema.ObjectId,
    ref: 'Ingredient',
    required: true,
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Ensure unique combination of user and ingredient
userPriceSchema.index({ user: 1, ingredient: 1 }, { unique: true });

const UserPrice = mongoose.model('UserPrice', userPriceSchema);

export default UserPrice;
