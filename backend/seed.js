import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Ingredient from './models/Ingredient.js';

dotenv.config();

const ingredients = [
  {
    name: 'Green Fodder',
    category: 'Fodder',
    dm: 20,
    cp: 8,
    icon: 'leaf',
    basePrice: 4.50
  },
  {
    name: 'Wheat Straw',
    category: 'Fodder',
    dm: 90,
    cp: 3,
    icon: 'barley',
    basePrice: 3.00
  },
  {
    name: 'Maize',
    category: 'Concentrate',
    dm: 88,
    cp: 9,
    icon: 'corn',
    basePrice: 22.00
  },
  {
    name: 'Soyabean Meal',
    category: 'Concentrate',
    dm: 90,
    cp: 44,
    icon: 'seed-outline',
    basePrice: 32.00
  },
  {
    name: 'Mineral Mixture',
    category: 'Supplement',
    dm: 98,
    cp: 0,
    icon: 'bottle-tonic-plus',
    basePrice: 45.00
  },
  {
    name: 'Common Salt',
    category: 'Supplement',
    dm: 98,
    cp: 0,
    icon: 'shaker-outline',
    basePrice: 6.00
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing ingredients
    await Ingredient.deleteMany();
    console.log('Cleared existing ingredients.');

    // Insert new ingredients
    await Ingredient.insertMany(ingredients);
    console.log('Ingredients seeded successfully!');

    process.exit();
  } catch (err) {
    console.error('Error seeding database:', err.message);
    process.exit(1);
  }
};

seedDB();
