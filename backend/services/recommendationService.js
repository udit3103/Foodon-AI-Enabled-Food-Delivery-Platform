const MenuItem = require('../models/MenuItem');
const Order = require('../models/Order');
const User = require('../models/User');

class RecommendationService {
  // Collaborative filtering based on user behavior
  async getRecommendations(userId, limit = 10) {
    try {
      const user = await User.findById(userId).populate('orderHistory');
      
      // Get user's past orders
      const userOrders = await Order.find({ user: userId })
        .populate('items.menuItem');

      // Extract ordered items
      const orderedItems = [];
      userOrders.forEach(order => {
        order.items.forEach(item => {
          orderedItems.push(item.menuItem._id.toString());
        });
      });

      // Get popular items (items ordered by other users)
      const allOrders = await Order.find({
        user: { $ne: userId }
      }).populate('items.menuItem');

      // Count item popularity
      const itemCounts = {};
      allOrders.forEach(order => {
        order.items.forEach(item => {
          const itemId = item.menuItem._id.toString();
          if (!orderedItems.includes(itemId)) {
            itemCounts[itemId] = (itemCounts[itemId] || 0) + item.quantity;
          }
        });
      });

      // Get user preferences
      const userPreferences = user.preferences || {};
      const favoriteCuisines = userPreferences.favoriteCuisines || [];

      // Build recommendation query
      let query = {
        _id: { $nin: orderedItems },
        isAvailable: true
      };

      // Filter by favorite cuisines if available
      if (favoriteCuisines.length > 0) {
        const restaurants = await require('../models/Restaurant').find({
          cuisine: { $in: favoriteCuisines }
        });
        const restaurantIds = restaurants.map(r => r._id);
        query.restaurant = { $in: restaurantIds };
      }

      // Get recommended items
      let recommendations = await MenuItem.find(query)
        .populate('restaurant', 'name cuisine')
        .sort({ orderCount: -1, 'rating.average': -1 })
        .limit(limit * 2);

      // Score and sort recommendations
      recommendations = recommendations.map(item => {
        const score = 
          (itemCounts[item._id.toString()] || 0) * 0.4 +
          item.orderCount * 0.3 +
          item.rating.average * 0.3;
        return { ...item.toObject(), score };
      });

      recommendations.sort((a, b) => b.score - a.score);

      return recommendations.slice(0, limit);
    } catch (error) {
      console.error('Recommendation error:', error);
      // Fallback to popular items
      return await this.getPopularItems(limit);
    }
  }

  // Get popular items
  async getPopularItems(limit = 10) {
    return await MenuItem.find({ isAvailable: true })
      .populate('restaurant', 'name')
      .sort({ orderCount: -1, 'rating.average': -1 })
      .limit(limit);
  }

  // Get recommendations based on category
  async getCategoryRecommendations(category, limit = 5) {
    return await MenuItem.find({
      category: category,
      isAvailable: true
    })
      .populate('restaurant', 'name')
      .sort({ orderCount: -1, 'rating.average': -1 })
      .limit(limit);
  }

  // Get similar items (same restaurant or category)
  async getSimilarItems(itemId, limit = 5) {
    const item = await MenuItem.findById(itemId);
    if (!item) return [];

    return await MenuItem.find({
      _id: { $ne: itemId },
      $or: [
        { restaurant: item.restaurant },
        { category: item.category }
      ],
      isAvailable: true
    })
      .populate('restaurant', 'name')
      .sort({ orderCount: -1 })
      .limit(limit);
  }
}

module.exports = new RecommendationService();


