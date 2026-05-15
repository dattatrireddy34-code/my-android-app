import mongoose from 'mongoose';

const cowSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters'],
  },
  breed: {
    type: String,
    required: [true, 'Please select a breed'],
    enum: [
      'Holstein Friesian',
      'Jersey',
      'Brown Swiss',
      'Guernsey',
      'Ayrshire',
      'Milking Shorthorn',
      'Gir',
      'Sahiwal',
      'Red Sindhi',
      'Tharparkar',
      'Rathi',
      'Ongole (partly dairy)',
    ],
  },
  age: {
    type: Number,
    required: [true, 'Please add age in months'],
  },
  weight: {
    type: Number,
    required: [true, 'Please add weight in kg'],
  },
  currentYield: {
    type: Number,
    default: 0,
  },
  targetYield: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active',
  },
  image: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Cow = mongoose.model('Cow', cowSchema);

export default Cow;
