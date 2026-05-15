import Ingredient from '../models/Ingredient.js';
import UserPrice from '../models/UserPrice.js';

// @desc    Get all ingredients
// @route   GET /api/ingredients
// @access  Private
export const getIngredients = async (req, res, next) => {
  try {
    const ingredients = await Ingredient.find();
    
    // Get user-specific prices
    const userPrices = await UserPrice.find({ user: req.user.id });
    
    // Map prices to ingredients
    const data = ingredients.map(ing => {
      const userPrice = userPrices.find(up => up.ingredient.toString() === ing._id.toString());
      return {
        ...ing._doc,
        currentPrice: userPrice ? userPrice.price : ing.basePrice
      };
    });

    res.status(200).json({
      success: true,
      count: data.length,
      data
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update user-specific ingredient price
// @route   POST /api/ingredients/:id/price
// @access  Private
export const updateIngredientPrice = async (req, res, next) => {
  try {
    const { price } = req.body;
    const ingredientId = req.params.id;

    let userPrice = await UserPrice.findOne({
      user: req.user.id,
      ingredient: ingredientId
    });

    if (userPrice) {
      userPrice.price = price;
      userPrice.updatedAt = Date.now();
      await userPrice.save();
    } else {
      userPrice = await UserPrice.create({
        user: req.user.id,
        ingredient: ingredientId,
        price
      });
    }

    res.status(200).json({
      success: true,
      data: userPrice
    });
  } catch (err) {
    next(err);
  }
};
