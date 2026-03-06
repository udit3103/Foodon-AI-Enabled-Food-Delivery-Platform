const express = require('express');
const Cart = require('../models/Cart');
const MenuItem = require('../models/MenuItem');
const Restaurant = require('../models/Restaurant');
const { protect } = require('../middleware/auth');
const router = express.Router();

// @route   GET /api/cart
// @desc    Get user's cart
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id })
      .populate('items.menuItem')
      .populate('restaurant', 'name deliveryFee minimumOrder');

    if (!cart) {
      cart = await Cart.create({ user: req.user._id });
    }

    res.json({
      success: true,
      data: cart
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/cart
// @desc    Add item to cart
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { menuItemId, quantity } = req.body;

    const menuItem = await MenuItem.findById(menuItemId);
    if (!menuItem || !menuItem.isAvailable) {
      return res.status(404).json({ message: 'Menu item not available' });
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = await Cart.create({ user: req.user._id });
    }

    // Check if cart has items from different restaurant
    if (cart.restaurant && cart.restaurant.toString() !== menuItem.restaurant.toString()) {
      return res.status(400).json({ 
        message: 'Cannot add items from different restaurant. Clear cart first.' 
      });
    }

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.menuItem.toString() === menuItemId
    );

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity || 1;
    } else {
      cart.items.push({
        menuItem: menuItemId,
        quantity: quantity || 1,
        price: menuItem.price
      });
    }

    // Set restaurant if not set
    if (!cart.restaurant) {
      cart.restaurant = menuItem.restaurant;
    }

    // Calculate totals
    cart.subtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const restaurant = await Restaurant.findById(cart.restaurant);
    cart.deliveryFee = restaurant ? restaurant.deliveryFee : 0;
    cart.total = cart.subtotal + cart.deliveryFee;

    await cart.save();

    const populatedCart = await Cart.findById(cart._id)
      .populate('items.menuItem')
      .populate('restaurant', 'name deliveryFee minimumOrder');

    res.json({
      success: true,
      data: populatedCart
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/cart/:itemId
// @desc    Update cart item quantity
// @access  Private
router.put('/:itemId', protect, async (req, res) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(
      item => item._id.toString() === req.params.itemId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }

    // Recalculate totals
    cart.subtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const restaurant = await Restaurant.findById(cart.restaurant);
    cart.deliveryFee = restaurant ? restaurant.deliveryFee : 0;
    cart.total = cart.subtotal + cart.deliveryFee;

    await cart.save();

    const populatedCart = await Cart.findById(cart._id)
      .populate('items.menuItem')
      .populate('restaurant', 'name deliveryFee minimumOrder');

    res.json({
      success: true,
      data: populatedCart
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/cart/:itemId
// @desc    Remove item from cart
// @access  Private
router.delete('/:itemId', protect, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = cart.items.filter(
      item => item._id.toString() !== req.params.itemId
    );

    // Recalculate totals
    cart.subtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const restaurant = await Restaurant.findById(cart.restaurant);
    cart.deliveryFee = restaurant ? restaurant.deliveryFee : 0;
    cart.total = cart.subtotal + cart.deliveryFee;

    // Clear restaurant if cart is empty
    if (cart.items.length === 0) {
      cart.restaurant = null;
    }

    await cart.save();

    const populatedCart = await Cart.findById(cart._id)
      .populate('items.menuItem')
      .populate('restaurant', 'name deliveryFee minimumOrder');

    res.json({
      success: true,
      data: populatedCart
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/cart
// @desc    Clear cart
// @access  Private
router.delete('/', protect, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = [];
    cart.restaurant = null;
    cart.subtotal = 0;
    cart.deliveryFee = 0;
    cart.total = 0;

    await cart.save();

    res.json({
      success: true,
      message: 'Cart cleared',
      data: cart
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;


