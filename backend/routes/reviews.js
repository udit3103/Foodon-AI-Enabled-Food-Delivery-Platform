const express = require('express');
const Review = require('../models/Review');
const Restaurant = require('../models/Restaurant');
const MenuItem = require('../models/MenuItem');
const { protect } = require('../middleware/auth');
const router = express.Router();

// @route   POST /api/reviews
// @desc    Create review
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { restaurant, menuItem, order, rating, comment } = req.body;

    // Check if review already exists for this order
    if (order) {
      const existingReview = await Review.findOne({ user: req.user._id, order });
      if (existingReview) {
        return res.status(400).json({ message: 'Review already exists for this order' });
      }
    }

    const review = await Review.create({
      user: req.user._id,
      restaurant,
      menuItem,
      order,
      rating,
      comment
    });

    // Update restaurant rating
    if (restaurant) {
      const reviews = await Review.find({ restaurant });
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
      await Restaurant.findByIdAndUpdate(restaurant, {
        'rating.average': avgRating,
        'rating.count': reviews.length
      });
    }

    // Update menu item rating
    if (menuItem) {
      const reviews = await Review.find({ menuItem });
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
      await MenuItem.findByIdAndUpdate(menuItem, {
        'rating.average': avgRating,
        'rating.count': reviews.length
      });
    }

    const populatedReview = await Review.findById(review._id)
      .populate('user', 'name')
      .populate('restaurant', 'name')
      .populate('menuItem', 'name');

    res.status(201).json({
      success: true,
      data: populatedReview
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/reviews
// @desc    Get reviews
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { restaurant, menuItem } = req.query;
    let query = {};

    if (restaurant) {
      query.restaurant = restaurant;
    }

    if (menuItem) {
      query.menuItem = menuItem;
    }

    const reviews = await Review.find(query)
      .populate('user', 'name avatar')
      .populate('restaurant', 'name')
      .populate('menuItem', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;


