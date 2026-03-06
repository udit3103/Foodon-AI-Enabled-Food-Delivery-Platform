const axios = require('axios');
const MenuItem = require('../models/MenuItem');
const Restaurant = require('../models/Restaurant');
const Order = require('../models/Order');

// Free LLM Options
// Option 1: Groq API (Free tier - Very fast, recommended)
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
// Option 2: HuggingFace Inference API (Free tier)
const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models';

class AIService {
  constructor() {
    this.groqApiKey = process.env.GROQ_API_KEY || '';
    this.huggingfaceApiKey = process.env.HUGGINGFACE_API_KEY || '';
    this.useGroq = !!this.groqApiKey; // Use Groq if API key is available
  }

  // Food delivery knowledge base
  getKnowledgeBase() {
    return {
      platform: "Foodon - Food Delivery Platform",
      features: [
        "Order food from multiple restaurants",
        "Track orders in real-time",
        "Cash on Delivery (COD) payment",
        "Browse restaurants by cuisine",
        "Filter menu items by dietary preferences",
        "View ratings and reviews",
        "Get personalized recommendations"
      ],
      cuisines: [
        "Italian", "Indian", "Chinese", "Mexican", "Japanese", 
        "American", "South Indian", "Street Food", "Mughlai", 
        "Vegetarian", "Vegan", "Biryani", "Kebabs", "Tandoori"
      ],
      payment: "Cash on Delivery (COD) - Payment is made when your order arrives",
      delivery: "Delivery time typically ranges from 20-60 minutes depending on location and restaurant",
      support: "I can help you with orders, menu items, restaurants, delivery times, payment, and recommendations"
    };
  }

  // Build intelligent prompt with context
  buildPrompt(message, context = [], userContext = {}) {
    const knowledge = this.getKnowledgeBase();
    const recentContext = context.slice(-5).map(c => 
      `User: ${c.user}\nAssistant: ${c.bot}`
    ).join('\n\n');

    const systemPrompt = `You are an intelligent and helpful food delivery assistant for ${knowledge.platform}. 
You are friendly, professional, and knowledgeable about food delivery services.

KNOWLEDGE BASE:
- Platform: ${knowledge.platform}
- Payment: ${knowledge.payment}
- Delivery: ${knowledge.delivery}
- Available Cuisines: ${knowledge.cuisines.join(', ')}
- Features: ${knowledge.features.join(', ')}

YOUR CAPABILITIES:
- Help users find restaurants and menu items
- Answer questions about orders and delivery
- Provide recommendations based on preferences
- Explain payment and delivery options
- Assist with account and profile questions

IMPORTANT RULES:
- Always be helpful and friendly
- Provide accurate information about the platform
- If you don't know something, admit it and suggest checking the website
- Keep responses concise but informative
- Use emojis sparingly (1-2 max per response)
- If asked about specific restaurants or items, mention they can browse the menu`;

    let userPrompt = message;
    
    if (userContext.hasOrders) {
      userPrompt += '\n\n[User has previous orders - you can mention order history]';
    }
    if (userContext.isLoggedIn) {
      userPrompt += '\n\n[User is logged in - can access orders, cart, profile]';
    }

    if (recentContext) {
      userPrompt = `Previous conversation:\n${recentContext}\n\nCurrent question: ${message}`;
    }

    return {
      system: systemPrompt,
      user: userPrompt
    };
  }

  // Chat using Groq API (Free, Fast, Recommended)
  async chatWithGroq(message, context = [], userContext = {}) {
    try {
      const prompts = this.buildPrompt(message, context, userContext);
      
      const response = await axios.post(
        GROQ_API_URL,
        {
          model: 'llama-3.1-8b-instant', // Free, fast model
          messages: [
            { role: 'system', content: prompts.system },
            { role: 'user', content: prompts.user }
          ],
          temperature: 0.7,
          max_tokens: 300,
          top_p: 1,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.groqApiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 10000
        }
      );

      return response.data.choices[0]?.message?.content?.trim() || this.getIntelligentFallback(message);
    } catch (error) {
      console.error('Groq API error:', error.response?.data || error.message);
      return null; // Fallback to other methods
    }
  }

  // Chat using HuggingFace (Free, Fallback)
  async chatWithHuggingFace(message, context = [], userContext = {}) {
    try {
      // Use a better conversational model
      const model = 'microsoft/DialoGPT-large'; // Better than medium
      
      const response = await axios.post(
        `${HUGGINGFACE_API_URL}/${model}`,
        {
          inputs: {
            past_user_inputs: context.slice(-3).map(c => c.user),
            generated_responses: context.slice(-3).map(c => c.bot),
            text: message
          },
          parameters: {
            max_length: 150,
            temperature: 0.7,
            top_p: 0.9
          }
        },
        {
          headers: {
            'Authorization': this.huggingfaceApiKey ? `Bearer ${this.huggingfaceApiKey}` : '',
            'Content-Type': 'application/json'
          },
          timeout: 15000
        }
      );

      return response.data.generated_text?.trim() || null;
    } catch (error) {
      console.error('HuggingFace API error:', error.response?.data || error.message);
      return null;
    }
  }

  // Main chat function with intelligent fallback (used internally)
  async chat(message, context = [], userContext = {}) {
    // This is now mainly used internally - chatWithContext handles the main flow
    let response = null;

    // Try Groq first (faster, better)
    if (this.useGroq) {
      response = await this.chatWithGroq(message, context, userContext);
    }

    // Fallback to HuggingFace
    if (!response && this.huggingfaceApiKey) {
      response = await this.chatWithHuggingFace(message, context, userContext);
    }

    // If still no response, use intelligent fallback
    if (!response) {
      response = this.getIntelligentFallback(message, userContext);
    }

    return response;
  }

  // Enhanced intelligent fallback with context awareness
  getIntelligentFallback(message, userContext = {}) {
    const lowerMessage = message.toLowerCase().trim();
    const knowledge = this.getKnowledgeBase();
    
    // Remove common filler words for better matching
    const cleanMessage = lowerMessage.replace(/\b(can you|could you|please|tell me|i want to|i need to|how do i|how can i|i would like|i'm looking for)\b/gi, '').trim();
    
    // Debug logging
    console.log('🤖 Chatbot analyzing:', lowerMessage.substring(0, 50));

    // Order tracking - check first with multiple patterns (most specific first)
    if (lowerMessage.includes('track') || lowerMessage.includes('where is my order') || lowerMessage.includes('order status') || 
        (lowerMessage.includes('order') && (lowerMessage.includes('where') || lowerMessage.includes('when') || lowerMessage.includes('status')))) {
      return userContext.hasOrders 
        ? "You can track your orders in the 'My Orders' section. Your order status updates in real-time! Current statuses include: pending, confirmed, preparing, ready, out for delivery, and delivered. Check your orders page for the latest updates."
        : "To track orders, first place an order! Once you have an order, you can view its real-time status in the 'My Orders' section. Orders update automatically as they progress through preparation and delivery.";
    }
    
    // Just "order" or "my order" (exact matches)
    if (lowerMessage === 'order' || lowerMessage === 'my order' || lowerMessage === 'orders' || lowerMessage === 'my orders') {
      return userContext.hasOrders
        ? "You can view all your orders in the 'My Orders' section. Click on any order to see detailed information including items, delivery address, and real-time status updates."
        : "You haven't placed any orders yet. Browse restaurants, add items to your cart, and place your first order! Once you have orders, you can track them in the 'My Orders' section.";
    }
    
    // General order questions
    if (lowerMessage.includes('order') && !lowerMessage.includes('restaurant')) {
      return "I can help you with orders! You can place orders by adding items to your cart and checking out. Once placed, you can track them in the 'My Orders' section. What would you like to know about ordering?";
    }

    // Menu and food items - check multiple patterns (simplified)
    if (lowerMessage.includes('menu') || lowerMessage.includes('food') || lowerMessage.includes('dish') || lowerMessage.includes('item') || 
        (lowerMessage.includes('what') && lowerMessage.includes('available')) || (lowerMessage.includes('show') && lowerMessage.includes('food')) ||
        lowerMessage.includes('eat') || lowerMessage.includes('hungry') || lowerMessage.includes('craving')) {
      if (lowerMessage.includes('vegetarian') || lowerMessage.includes('vegan')) {
        return "We have plenty of vegetarian and vegan options! Browse our menu and use the vegetarian/vegan filter to find dishes that suit your dietary preferences. Many restaurants offer plant-based alternatives.";
      }
      if (lowerMessage.includes('recommend') || lowerMessage.includes('suggest') || lowerMessage.includes('popular') || lowerMessage.includes('best')) {
        return "I'd recommend checking out our 'Popular Dishes' section on the home page! You can also browse restaurants by cuisine type. Popular cuisines include Indian, Italian, Chinese, and Street Food. What type of cuisine are you in the mood for?";
      }
      if (lowerMessage.includes('pizza') || lowerMessage.includes('burger') || lowerMessage.includes('biryani') || lowerMessage.includes('dosa') || 
          lowerMessage.includes('taco') || lowerMessage.includes('sushi') || lowerMessage.includes('chinese') || lowerMessage.includes('indian')) {
        const restaurant = lowerMessage.includes('pizza') ? 'Pizza Paradise' : lowerMessage.includes('burger') ? 'Burger King Deluxe' : 
                          lowerMessage.includes('biryani') ? 'Biryani Express' : lowerMessage.includes('dosa') ? 'South Indian Delights' : 'multiple restaurants';
        return `Great choice! We have ${restaurant} offering that. Browse the restaurants section and click on any restaurant to see their full menu with prices and descriptions!`;
      }
      return "Browse our extensive menu featuring dishes from multiple restaurants! You can search by name, filter by category or cuisine, and even filter by dietary preferences (vegetarian, vegan). Each item shows price, description, and ratings. What are you craving today?";
    }

    // Delivery questions - multiple patterns
    if (lowerMessage.includes('delivery') || lowerMessage.includes('time') || lowerMessage.includes('how long') || 
        lowerMessage.includes('when') && lowerMessage.includes('arrive') || lowerMessage.includes('deliver') || 
        lowerMessage.includes('fast') || lowerMessage.includes('quick')) {
      if (lowerMessage.includes('fast') || lowerMessage.includes('quick') || lowerMessage.includes('soon') || lowerMessage.includes('asap')) {
        return "Delivery times typically range from 20-60 minutes depending on your location and the restaurant. Street food and fast food items usually arrive faster (20-35 min), while full meals from restaurants may take 30-60 minutes. The estimated time is shown for each restaurant.";
      }
      return `${knowledge.delivery}. The exact time depends on your location, restaurant preparation time, and traffic conditions. Each restaurant shows their estimated delivery time range. You can track your order in real-time once it's placed!`;
    }

    // Payment questions - multiple patterns
    if (lowerMessage.includes('payment') || lowerMessage.includes('pay') || lowerMessage.includes('money') || lowerMessage.includes('cost') ||
        lowerMessage.includes('how much') || lowerMessage.includes('price') || lowerMessage.includes('fee') || lowerMessage.includes('charge')) {
      if (lowerMessage.includes('online') || lowerMessage.includes('card') || lowerMessage.includes('digital') || lowerMessage.includes('upi') || lowerMessage.includes('wallet')) {
        return "Currently, we offer Cash on Delivery (COD) for all orders. You pay when your order arrives at your doorstep. This ensures you receive your order before payment. We're working on adding online payment options soon!";
      }
      if (lowerMessage.includes('delivery fee') || lowerMessage.includes('delivery charge')) {
        return "Delivery fees vary by restaurant, typically ranging from ₹29 to ₹79. The delivery fee is clearly shown for each restaurant and is added to your order total. Some restaurants may offer free delivery on orders above a certain amount.";
      }
      return `${knowledge.payment}. No need to pay in advance - just place your order and pay the delivery person when you receive your food. The total amount includes item prices plus delivery fee, which varies by restaurant.`;
    }

    // Restaurant questions - multiple patterns
    if (lowerMessage.includes('restaurant') || lowerMessage.includes('cuisine') || lowerMessage.includes('place') || 
        lowerMessage.includes('where') && lowerMessage.includes('eat') || lowerMessage.includes('what') && lowerMessage.includes('restaurant') ||
        lowerMessage.includes('list') && lowerMessage.includes('restaurant')) {
      if (lowerMessage.includes('best') || lowerMessage.includes('top') || lowerMessage.includes('rated') || lowerMessage.includes('popular')) {
        return "Our top-rated restaurants are displayed on the home page! You can sort restaurants by rating, delivery time, or cuisine type. Each restaurant shows ratings, reviews, delivery time, and minimum order amount. Browse and find your favorite!";
      }
      if (lowerMessage.includes('indian') || lowerMessage.includes('italian') || lowerMessage.includes('chinese') || lowerMessage.includes('mexican') || 
          lowerMessage.includes('japanese') || lowerMessage.includes('street food') || lowerMessage.includes('south indian')) {
        const cuisine = lowerMessage.includes('indian') ? 'Indian' : lowerMessage.includes('italian') ? 'Italian' : 
                       lowerMessage.includes('chinese') ? 'Chinese' : lowerMessage.includes('mexican') ? 'Mexican' :
                       lowerMessage.includes('japanese') ? 'Japanese' : lowerMessage.includes('street') ? 'Street Food' : 'South Indian';
        return `We have great ${cuisine} restaurants! Browse the restaurants section and use the cuisine filter to find ${cuisine} options. Each restaurant shows their menu, ratings, delivery time, and prices. What would you like to order?`;
      }
      return `We partner with ${knowledge.cuisines.length}+ restaurants offering various cuisines including ${knowledge.cuisines.slice(0, 5).join(', ')}, and more! Use the search and filter options to find restaurants by cuisine, location, or rating. What type of food are you looking for?`;
    }

    // Cart questions
    if (lowerMessage.includes('cart') || lowerMessage.includes('basket') || lowerMessage.includes('add')) {
      return "To add items to your cart, browse restaurants and click 'Add to Cart' on any menu item. You can view your cart anytime, update quantities, or remove items. When ready, proceed to checkout. Note: You can only add items from one restaurant at a time to your cart.";
    }

    // Price questions
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('expensive') || lowerMessage.includes('cheap')) {
      return "Prices vary by restaurant and item. You can see the price for each menu item displayed in Indian Rupees (₹). We have options for every budget - from affordable street food to premium restaurant meals. Browse the menu to see prices for specific items!";
    }

    // Greetings - check at start of message
    if (lowerMessage.match(/^(hi|hello|hey|greetings|good morning|good afternoon|good evening|namaste|namaskar)/) || 
        lowerMessage === 'hi' || lowerMessage === 'hello' || lowerMessage === 'hey') {
      return "Hello! 👋 I'm your food delivery assistant. I can help you find restaurants, browse menus, track orders, answer questions about delivery and payment, or provide recommendations. What would you like to know?";
    }

    // Help requests
    if (lowerMessage.includes('help') || lowerMessage.includes('what can you') || lowerMessage.includes('what do you') || 
        lowerMessage.includes('how can you help') || lowerMessage.includes('what are you')) {
      return `I can help you with:\n• Finding restaurants and menu items\n• Tracking your orders\n• Answering questions about delivery and payment\n• Providing food recommendations\n• Explaining how to use the platform\n\n${knowledge.support}. What would you like help with?`;
    }

    // Thank you
    if (lowerMessage.match(/^(thanks|thank you|thank|appreciate|ty)/) || lowerMessage.includes('thank')) {
      return "You're welcome! 😊 If you need any more help with your food order, just ask. Enjoy your meal!";
    }
    
    // Questions about the platform
    if (lowerMessage.includes('what is') || lowerMessage.includes('what are') || lowerMessage.includes('explain') || 
        lowerMessage.includes('how does') || lowerMessage.includes('how to')) {
      if (lowerMessage.includes('foodon') || lowerMessage.includes('platform') || lowerMessage.includes('app')) {
        return `${knowledge.platform} is a food delivery platform where you can order from multiple restaurants. You can browse menus, add items to cart, place orders, and track them in real-time. We offer Cash on Delivery payment. What would you like to know more about?`;
      }
    }
    
    // Specific food item searches (should be caught by chatWithContext, but fallback here too)
    const foodKeywords = ['pizza', 'burger', 'biryani', 'dosa', 'idli', 'taco', 'sushi', 'noodles', 'fried rice', 
                         'chicken', 'mutton', 'paneer', 'samosa', 'vada pav', 'pav bhaji', 'pani puri'];
    for (const keyword of foodKeywords) {
      if (lowerMessage.includes(keyword)) {
        return `I can help you find ${keyword}! Browse our restaurants section and search for "${keyword}" or check the menu of restaurants that serve it. You can also use the search bar to find specific dishes. Would you like me to help you find a restaurant that serves ${keyword}?`;
      }
    }

    // If message is very short or unclear, ask for clarification
    if (lowerMessage.length < 5 || lowerMessage.match(/^(ok|okay|yes|no|yep|nope|hmm|hmmm)$/)) {
      return "I'm here to help! You can ask me about:\n• Restaurants and menu items\n• Placing and tracking orders\n• Delivery times and fees\n• Payment options\n• Food recommendations\n\nWhat would you like to know?";
    }

    // Check for any question words - provide helpful response
    if (lowerMessage.includes('?') || lowerMessage.match(/\b(what|how|when|where|why|which|who)\b/)) {
      return `I understand you're asking: "${message}". Let me help you!\n\nI can assist with:\n• Finding restaurants and dishes (try: "find biryani" or "show me pizza")\n• Order tracking (try: "track my order")\n• Delivery information (try: "how long does delivery take?")\n• Payment options (try: "how do I pay?")\n• Restaurant recommendations (try: "best restaurants")\n\nWhat specific information are you looking for?`;
    }
    
    // Default intelligent response - acknowledge the message
    return `Thanks for your message! I'm here to help with your food delivery needs. You can ask me about:\n\n• Restaurants and menu items (e.g., "find biryani", "show me pizza")\n• Order tracking (e.g., "track my order")\n• Delivery times (e.g., "how long does delivery take?")\n• Payment options (e.g., "how do I pay?")\n• Recommendations (e.g., "best restaurants")\n\nWhat would you like to know?`;
  }

  // Enhanced chat with database context
  async chatWithContext(message, context = [], userId = null) {
    let userContext = {
      isLoggedIn: !!userId,
      hasOrders: false,
      favoriteCuisines: []
    };

    // Get user context from database if logged in
    if (userId) {
      try {
        const User = require('../models/User');
        const user = await User.findById(userId);
        if (user) {
          const orderCount = await Order.countDocuments({ user: userId });
          userContext.hasOrders = orderCount > 0;
          userContext.favoriteCuisines = user.preferences?.favoriteCuisines || [];
        }
      } catch (error) {
        console.error('Error fetching user context:', error);
      }
    }

    const lowerMessage = message.toLowerCase().trim();
    
    // FIRST: Try database search for specific items/restaurants (most specific)
    const foodKeywords = ['pizza', 'burger', 'biryani', 'dosa', 'idli', 'taco', 'sushi', 'noodles', 'fried rice', 
                         'chicken', 'mutton', 'paneer', 'samosa', 'vada pav', 'pav bhaji', 'pani puri', 'kebab',
                         'tandoori', 'curry', 'butter chicken', 'masala', 'uttapam', 'vada', 'naan', 'raita'];
    
    // Check if message contains food keywords
    let foundKeyword = null;
    for (const keyword of foodKeywords) {
      if (lowerMessage.includes(keyword)) {
        foundKeyword = keyword;
        break;
      }
    }
    
    // Also check for search patterns
    const searchPatterns = ['find', 'search', 'looking for', 'show me', 'where can i get', 'i want', 'need', 'looking', 'get me'];
    const isSearchQuery = searchPatterns.some(pattern => lowerMessage.includes(pattern));
    
    // Try database search if keyword found or search pattern detected
    if (foundKeyword || isSearchQuery) {
      try {
        let searchTerm = foundKeyword || message;
        
        // Clean up search term
        if (!foundKeyword) {
          searchPatterns.forEach(pattern => {
            searchTerm = searchTerm.replace(new RegExp(pattern, 'gi'), '');
          });
          searchTerm = searchTerm.replace(/[?.,!]/g, '').trim();
        }
        
        if (searchTerm.length >= 2) {
          // Search menu items
          const items = await MenuItem.find({
            $or: [
              { name: { $regex: searchTerm, $options: 'i' } },
              { description: { $regex: searchTerm, $options: 'i' } },
              { category: { $regex: searchTerm, $options: 'i' } },
              { tags: { $in: [new RegExp(searchTerm, 'i')] } }
            ],
            isAvailable: true
          }).limit(5).populate('restaurant', 'name');

          if (items.length > 0) {
            const itemList = items.map(item => `• ${item.name} from ${item.restaurant.name} - ₹${item.price}`).join('\n');
            return `I found these items matching "${searchTerm}":\n\n${itemList}\n\nYou can click on any restaurant to view the full menu and add items to your cart!`;
          }
          
          // Try searching restaurants if no items found
          if (searchTerm.length > 3) {
            const restaurants = await Restaurant.find({
              $or: [
                { name: { $regex: searchTerm, $options: 'i' } },
                { cuisine: { $in: [new RegExp(searchTerm, 'i')] } }
              ],
              isActive: true
            }).limit(3);
            
            if (restaurants.length > 0) {
              const restList = restaurants.map(r => `• ${r.name} - ${r.cuisine.join(', ')}`).join('\n');
              return `I found these restaurants matching "${searchTerm}":\n\n${restList}\n\nClick on any restaurant to browse their menu!`;
            }
          }
        }
      } catch (error) {
        console.error('Error searching items:', error);
      }
    }

    // SECOND: Try LLM APIs (Groq or HuggingFace)
    let response = null;
    if (this.useGroq) {
      response = await this.chatWithGroq(message, context, userContext);
    }
    if (!response && this.huggingfaceApiKey) {
      response = await this.chatWithHuggingFace(message, context, userContext);
    }

    // THIRD: Use intelligent fallback (always works, most comprehensive)
    if (!response) {
      response = this.getIntelligentFallback(message, userContext);
    }

    return response;
  }

  // Generate content using free models
  async generateContent(prompt, type = 'description') {
    try {
      if (this.useGroq) {
        const response = await axios.post(
          GROQ_API_URL,
          {
            model: 'llama-3.1-8b-instant',
            messages: [
              {
                role: 'system',
                content: `You are a creative food writer. Generate engaging, appetizing descriptions for food items and restaurants. Keep descriptions concise (2-3 sentences) and appealing.`
              },
              {
                role: 'user',
                content: prompt
              }
            ],
            temperature: 0.8,
            max_tokens: 150
          },
          {
            headers: {
              'Authorization': `Bearer ${this.groqApiKey}`,
              'Content-Type': 'application/json'
            }
          }
        );
        return response.data.choices[0]?.message?.content?.trim() || this.getDefaultContent(type);
      }
    } catch (error) {
      console.error('Content generation error:', error);
    }
    return this.getDefaultContent(type);
  }

  getDefaultContent(type) {
    const defaults = {
      restaurant: "A delightful restaurant offering delicious meals with fresh ingredients and excellent service.",
      menu: "A delicious dish prepared with care using quality ingredients.",
      tagline: "Delicious food, delivered to your door!"
    };
    return defaults[type] || defaults.menu;
  }

  // Generate restaurant description
  async generateRestaurantDescription(name, cuisine) {
    const prompt = `Write an appetizing 2-3 sentence description for a restaurant named "${name}" that serves ${cuisine} cuisine. Make it appealing and highlight what makes it special.`;
    return await this.generateContent(prompt, 'restaurant');
  }

  // Generate menu item description
  async generateMenuItemDescription(name, category) {
    const prompt = `Write a mouth-watering 2-3 sentence description for a ${category} dish called "${name}". Make it sound delicious and highlight key ingredients or flavors.`;
    return await this.generateContent(prompt, 'menu');
  }

  // Generate tagline
  async generateTagline(restaurantName) {
    const prompt = `Create a catchy, short tagline (5-8 words) for a restaurant named "${restaurantName}". Make it memorable and food-related.`;
    return await this.generateContent(prompt, 'tagline');
  }
}

module.exports = new AIService();
