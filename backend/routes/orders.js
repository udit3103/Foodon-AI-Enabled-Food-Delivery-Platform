const express = require('express');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const MenuItem = require('../models/MenuItem');
const Restaurant = require('../models/Restaurant');
const { protect } = require('../middleware/auth');
const router = express.Router();

// @route   POST /api/orders
// @desc    Create new order
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id })
      .populate('items.menuItem');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const restaurant = await Restaurant.findById(cart.restaurant);
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    // Check minimum order
    if (cart.subtotal < restaurant.minimumOrder) {
      return res.status(400).json({ 
        message: `Minimum order amount is ${restaurant.minimumOrder}` 
      });
    }

    // Create order
    const order = await Order.create({
      user: req.user._id,
      restaurant: cart.restaurant,
      items: cart.items.map(item => ({
        menuItem: item.menuItem._id,
        quantity: item.quantity,
        price: item.price
      })),
      subtotal: cart.subtotal,
      deliveryFee: cart.deliveryFee,
      total: cart.total,
      deliveryAddress: req.body.deliveryAddress || req.user.address,
      paymentMethod: req.body.paymentMethod || 'cod',
      notes: req.body.notes || '',
      estimatedDeliveryTime: new Date(Date.now() + restaurant.deliveryTime.max * 60000)
    });

    // Update menu item order counts
    for (const item of cart.items) {
      await MenuItem.findByIdAndUpdate(item.menuItem._id, {
        $inc: { orderCount: item.quantity }
      });
    }

    // Clear cart
    cart.items = [];
    cart.restaurant = null;
    cart.subtotal = 0;
    cart.deliveryFee = 0;
    cart.total = 0;
    await cart.save();

    // Emit socket event
    const io = req.app.get('io');
    if (io) {
      io.to(`order-${order._id}`).emit('order-update', {
        orderId: order._id,
        status: order.status
      });
      io.to(`restaurant-${restaurant._id}`).emit('new-order', {
        orderId: order._id,
        restaurant: restaurant._id
      });
    }

    const populatedOrder = await Order.findById(order._id)
      .populate('user', 'name email phone')
      .populate('restaurant', 'name')
      .populate('items.menuItem');

    res.status(201).json({
      success: true,
      data: populatedOrder
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/orders
// @desc    Get user's orders
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    let query = { user: req.user._id };

    // Restaurant owners see their restaurant orders
    if (req.user.role === 'restaurant') {
      const Restaurant = require('../models/Restaurant');
      const restaurants = await Restaurant.find({ owner: req.user._id });
      const restaurantIds = restaurants.map(r => r._id);
      query = { restaurant: { $in: restaurantIds } };
    }

    // Admins see all orders
    if (req.user.role === 'admin') {
      query = {};
    }

    const orders = await Order.find(query)
      .populate('user', 'name email')
      .populate('restaurant', 'name')
      .populate('items.menuItem')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/orders/:id
// @desc    Get single order
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email phone address')
      .populate('restaurant', 'name address phone')
      .populate('items.menuItem')
      .populate('deliveryPartner', 'name phone');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check authorization
    if (order.user._id.toString() !== req.user._id.toString() && 
        req.user.role !== 'admin' && 
        req.user.role !== 'restaurant') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status
// @access  Private (Restaurant owner or Admin)
router.put('/:id/status', protect, async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'out-for-delivery', 'delivered', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const order = await Order.findById(req.params.id)
      .populate('restaurant');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check authorization
    const isOwner = order.restaurant.owner.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    order.status = status;
    if (status === 'delivered') {
      order.paymentStatus = 'completed';
    }
    await order.save();

    // Emit socket event
    const io = req.app.get('io');
    if (io) {
      io.to(`order-${order._id}`).emit('order-update', {
        orderId: order._id,
        status: order.status
      });
    }

    const updatedOrder = await Order.findById(order._id)
      .populate('user', 'name email')
      .populate('restaurant', 'name')
      .populate('items.menuItem');

    res.json({
      success: true,
      data: updatedOrder
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;


