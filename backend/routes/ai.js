const express = require('express');
const aiService = require('../services/aiService');
const recommendationService = require('../services/recommendationService');
const { protect } = require('../middleware/auth');
const router = express.Router();

// @route   POST /api/ai/chat
// @desc    AI Chatbot (Enhanced with context awareness)
// @access  Public (but can use user context if token provided)
router.post('/chat', async (req, res) => {
  try {
    const { message, context = [] } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Message is required' });
    }

    // Try to get user ID from token (optional)
    let userId = null;
    try {
      if (req.headers.authorization) {
        const jwt = require('jsonwebtoken');
        const token = req.headers.authorization.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret_key_12345_change_in_production');
        userId = decoded.id;
      }
    } catch (error) {
      // Not logged in or invalid token - continue without user context
    }

    // Get intelligent response with context
    const response = await aiService.chatWithContext(message.trim(), context, userId);

    res.json({
      success: true,
      response,
      context: [...context, { user: message, bot: response }]
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   GET /api/ai/recommendations
// @desc    Get AI-powered recommendations
// @access  Private
router.get('/recommendations', protect, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const recommendations = await recommendationService.getRecommendations(req.user._id, limit);

    res.json({
      success: true,
      count: recommendations.length,
      data: recommendations
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/ai/recommendations/popular
// @desc    Get popular items
// @access  Public
router.get('/recommendations/popular', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const items = await recommendationService.getPopularItems(limit);

    res.json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/ai/recommendations/similar/:itemId
// @desc    Get similar items
// @access  Public
router.get('/recommendations/similar/:itemId', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    const items = await recommendationService.getSimilarItems(req.params.itemId, limit);

    res.json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/ai/generate-content
// @desc    Generate AI content
// @access  Private (Restaurant owner or Admin)
router.post('/generate-content', protect, async (req, res) => {
  try {
    const { type, name, cuisine, category } = req.body;

    let content;
    switch (type) {
      case 'restaurant':
        content = await aiService.generateRestaurantDescription(name, cuisine);
        break;
      case 'menu':
        content = await aiService.generateMenuItemDescription(name, category);
        break;
      case 'tagline':
        content = await aiService.generateTagline(name);
        break;
      default:
        return res.status(400).json({ message: 'Invalid content type' });
    }

    res.json({
      success: true,
      content
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

