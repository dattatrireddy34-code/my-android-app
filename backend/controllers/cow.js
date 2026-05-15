import Cow from '../models/Cow.js';

// @desc    Get all cows
// @route   GET /api/cows
// @access  Private
export const getCows = async (req, res, next) => {
  try {
    const cows = await Cow.find({ user: req.user.id });
    res.status(200).json({
      success: true,
      count: cows.length,
      data: cows,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single cow
// @route   GET /api/cows/:id
// @access  Private
export const getCow = async (req, res, next) => {
  try {
    const cow = await Cow.findOne({ _id: req.params.id, user: req.user.id });

    if (!cow) {
      return res.status(404).json({
        success: false,
        error: 'Cow not found',
      });
    }

    res.status(200).json({
      success: true,
      data: cow,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new cow
// @route   POST /api/cows
// @access  Private
export const createCow = async (req, res, next) => {
  try {
    // Add user to req.body
    req.body.user = req.user.id;

    const cow = await Cow.create(req.body);

    res.status(201).json({
      success: true,
      data: cow,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update cow
// @route   PUT /api/cows/:id
// @access  Private
export const updateCow = async (req, res, next) => {
  try {
    let cow = await Cow.findOne({ _id: req.params.id, user: req.user.id });

    if (!cow) {
      return res.status(404).json({
        success: false,
        error: 'Cow not found',
      });
    }

    cow = await Cow.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: cow,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete cow
// @route   DELETE /api/cows/:id
// @access  Private
export const deleteCow = async (req, res, next) => {
  try {
    const cow = await Cow.findOne({ _id: req.params.id, user: req.user.id });

    if (!cow) {
      return res.status(404).json({
        success: false,
        error: 'Cow not found',
      });
    }

    await cow.deleteOne();

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (err) {
    next(err);
  }
};
