const mongoose = require('mongoose');
require('dotenv').config();

const User = require('../models/User');
const Restaurant = require('../models/Restaurant');
const MenuItem = require('../models/MenuItem');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/foodon', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB Connected for seeding'))
.catch(err => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

const seedData = async () => {
  try {
    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Restaurant.deleteMany({});
    await MenuItem.deleteMany({});

    // Create Admin User
    console.log('Creating admin user...');
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@foodon.com',
      password: 'admin123',
      role: 'admin',
      phone: '+1234567890'
    });
    console.log('Admin created:', admin.email, 'Password: admin123');

    // Create Restaurant Owner
    const restaurantOwner = await User.create({
      name: 'John Restaurant Owner',
      email: 'owner@foodon.com',
      password: 'owner123',
      role: 'restaurant',
      phone: '+1234567891'
    });
    console.log('Restaurant owner created:', restaurantOwner.email, 'Password: owner123');

    // Create Regular User
    const regularUser = await User.create({
      name: 'John Doe',
      email: 'user@foodon.com',
      password: 'user123',
      role: 'user',
      phone: '+1234567892'
    });
    console.log('Regular user created:', regularUser.email, 'Password: user123');

    // Create Restaurants
    console.log('Creating restaurants...');
    const restaurants = [
      {
        name: 'Pizza Paradise',
        owner: restaurantOwner._id,
        description: 'Authentic Italian pizzas with fresh ingredients and traditional recipes. Family-owned since 1990.',
        cuisine: ['Italian', 'Pizza'],
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
        address: {
          street: '123 Main Street',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          coordinates: { lat: 40.7128, lng: -74.0060 }
        },
        phone: '+1-555-0101',
        email: 'info@pizzaparadise.com',
        openingHours: {
          monday: { open: '11:00', close: '22:00', isOpen: true },
          tuesday: { open: '11:00', close: '22:00', isOpen: true },
          wednesday: { open: '11:00', close: '22:00', isOpen: true },
          thursday: { open: '11:00', close: '22:00', isOpen: true },
          friday: { open: '11:00', close: '23:00', isOpen: true },
          saturday: { open: '11:00', close: '23:00', isOpen: true },
          sunday: { open: '12:00', close: '21:00', isOpen: true }
        },
        rating: { average: 4.5, count: 120 },
        deliveryTime: { min: 25, max: 45 },
        deliveryFee: 49,
        minimumOrder: 299,
        isActive: true
      },
      {
        name: 'Burger King Deluxe',
        owner: restaurantOwner._id,
        description: 'Gourmet burgers made with premium beef, fresh vegetables, and artisanal buns. A burger lover\'s paradise!',
        cuisine: ['American', 'Burgers', 'Fast Food'],
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
        address: {
          street: '456 Oak Avenue',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90001',
          coordinates: { lat: 34.0522, lng: -118.2437 }
        },
        phone: '+1-555-0102',
        email: 'info@burgerkingdeluxe.com',
        openingHours: {
          monday: { open: '10:00', close: '22:00', isOpen: true },
          tuesday: { open: '10:00', close: '22:00', isOpen: true },
          wednesday: { open: '10:00', close: '22:00', isOpen: true },
          thursday: { open: '10:00', close: '22:00', isOpen: true },
          friday: { open: '10:00', close: '23:00', isOpen: true },
          saturday: { open: '10:00', close: '23:00', isOpen: true },
          sunday: { open: '11:00', close: '22:00', isOpen: true }
        },
        rating: { average: 4.3, count: 95 },
        deliveryTime: { min: 20, max: 40 },
        deliveryFee: 59,
        minimumOrder: 249,
        isActive: true
      },
      {
        name: 'Sushi Master',
        owner: restaurantOwner._id,
        description: 'Fresh sushi and Japanese cuisine prepared by master chefs. Experience authentic Japanese flavors.',
        cuisine: ['Japanese', 'Sushi', 'Asian'],
        image:  'https://images.unsplash.com/photo-1565299585323-38174c4b6a5e?w=800',
        address: {
          street: '789 Pine Street',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94102',
          coordinates: { lat: 37.7749, lng: -122.4194 }
        },
        phone: '+1-555-0103',
        email: 'info@sushimaster.com',
        openingHours: {
          monday: { open: '17:00', close: '22:00', isOpen: true },
          tuesday: { open: '17:00', close: '22:00', isOpen: true },
          wednesday: { open: '17:00', close: '22:00', isOpen: true },
          thursday: { open: '17:00', close: '22:00', isOpen: true },
          friday: { open: '17:00', close: '23:00', isOpen: true },
          saturday: { open: '17:00', close: '23:00', isOpen: true },
          sunday: { open: '17:00', close: '21:00', isOpen: true }
        },
        rating: { average: 4.7, count: 150 },
        deliveryTime: { min: 30, max: 50 },
        deliveryFee: 79,
        minimumOrder: 399,
        isActive: true
      },
      {
        name: 'Taco Fiesta',
        owner: restaurantOwner._id,
        description: 'Authentic Mexican tacos, burritos, and quesadillas. Spice up your day with our flavorful dishes!',
        cuisine: ['Mexican', 'Latin', 'Fast Food'],
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800',
        address: {
          street: '321 Elm Street',
          city: 'Chicago',
          state: 'IL',
          zipCode: '60601',
          coordinates: { lat: 41.8781, lng: -87.6298 }
        },
        phone: '+1-555-0104',
        email: 'info@tacofiesta.com',
        openingHours: {
          monday: { open: '11:00', close: '21:00', isOpen: true },
          tuesday: { open: '11:00', close: '21:00', isOpen: true },
          wednesday: { open: '11:00', close: '21:00', isOpen: true },
          thursday: { open: '11:00', close: '21:00', isOpen: true },
          friday: { open: '11:00', close: '22:00', isOpen: true },
          saturday: { open: '11:00', close: '22:00', isOpen: true },
          sunday: { open: '12:00', close: '20:00', isOpen: true }
        },
        rating: { average: 4.4, count: 88 },
        deliveryTime: { min: 25, max: 45 },
        deliveryFee: 39,
        minimumOrder: 199,
        isActive: true
      },
      {
        name: 'Veggie Delight',
        owner: restaurantOwner._id,
        description: '100% vegetarian and vegan options. Healthy, delicious, and environmentally friendly meals.',
        cuisine: ['Vegetarian', 'Vegan', 'Healthy'],
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800',
        address: {
          street: '654 Maple Avenue',
          city: 'Seattle',
          state: 'WA',
          zipCode: '98101',
          coordinates: { lat: 47.6062, lng: -122.3321 }
        },
        phone: '+1-555-0105',
        email: 'info@veggiedelight.com',
        openingHours: {
          monday: { open: '10:00', close: '21:00', isOpen: true },
          tuesday: { open: '10:00', close: '21:00', isOpen: true },
          wednesday: { open: '10:00', close: '21:00', isOpen: true },
          thursday: { open: '10:00', close: '21:00', isOpen: true },
          friday: { open: '10:00', close: '22:00', isOpen: true },
          saturday: { open: '10:00', close: '22:00', isOpen: true },
          sunday: { open: '11:00', close: '20:00', isOpen: true }
        },
        rating: { average: 4.6, count: 110 },
        deliveryTime: { min: 30, max: 50 },
        deliveryFee: 69,
        minimumOrder: 299,
        isActive: true
      },
      {
        name: 'Curry House',
        owner: restaurantOwner._id,
        description: 'Authentic Indian curries, biryanis, and tandoori dishes. Aromatic spices and rich flavors await!',
        cuisine: ['Indian', 'Asian', 'Spicy'],
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800',
        address: {
          street: '987 Cedar Street',
          city: 'Boston',
          state: 'MA',
          zipCode: '02101',
          coordinates: { lat: 42.3601, lng: -71.0589 }
        },
        phone: '+1-555-0106',
        email: 'info@curryhouse.com',
        openingHours: {
          monday: { open: '12:00', close: '22:00', isOpen: true },
          tuesday: { open: '12:00', close: '22:00', isOpen: true },
          wednesday: { open: '12:00', close: '22:00', isOpen: true },
          thursday: { open: '12:00', close: '22:00', isOpen: true },
          friday: { open: '12:00', close: '23:00', isOpen: true },
          saturday: { open: '12:00', close: '23:00', isOpen: true },
          sunday: { open: '12:00', close: '21:00', isOpen: true }
        },
        rating: { average: 4.5, count: 130 },
        deliveryTime: { min: 35, max: 55 },
        deliveryFee: 69,
        minimumOrder: 349,
        isActive: true
      },
      {
        name: 'Biryani Express',
        owner: restaurantOwner._id,
        description: 'Authentic Hyderabadi and Lucknowi biryanis with aromatic basmati rice and tender meat. A royal feast!',
        cuisine: ['Indian', 'Biryani', 'Mughlai'],
        image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800',
        address: {
          street: '456 MG Road',
          city: 'Mumbai',
          state: 'Maharashtra',
          zipCode: '400001',
          coordinates: { lat: 19.0760, lng: 72.8777 }
        },
        phone: '+91-9876543210',
        email: 'info@biryaniexpress.com',
        openingHours: {
          monday: { open: '11:00', close: '23:00', isOpen: true },
          tuesday: { open: '11:00', close: '23:00', isOpen: true },
          wednesday: { open: '11:00', close: '23:00', isOpen: true },
          thursday: { open: '11:00', close: '23:00', isOpen: true },
          friday: { open: '11:00', close: '23:00', isOpen: true },
          saturday: { open: '11:00', close: '23:00', isOpen: true },
          sunday: { open: '11:00', close: '23:00', isOpen: true }
        },
        rating: { average: 4.8, count: 200 },
        deliveryTime: { min: 30, max: 50 },
        deliveryFee: 49,
        minimumOrder: 299,
        isActive: true
      },
      {
        name: 'South Indian Delights',
        owner: restaurantOwner._id,
        description: 'Traditional South Indian breakfast and meals. Crispy dosas, fluffy idlis, and authentic sambar.',
        cuisine: ['South Indian', 'Vegetarian', 'Breakfast'],
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800',
        address: {
          street: '789 Brigade Road',
          city: 'Bangalore',
          state: 'Karnataka',
          zipCode: '560001',
          coordinates: { lat: 12.9716, lng: 77.5946 }
        },
        phone: '+91-9876543211',
        email: 'info@southindiandelights.com',
        openingHours: {
          monday: { open: '07:00', close: '22:00', isOpen: true },
          tuesday: { open: '07:00', close: '22:00', isOpen: true },
          wednesday: { open: '07:00', close: '22:00', isOpen: true },
          thursday: { open: '07:00', close: '22:00', isOpen: true },
          friday: { open: '07:00', close: '22:00', isOpen: true },
          saturday: { open: '07:00', close: '22:00', isOpen: true },
          sunday: { open: '07:00', close: '22:00', isOpen: true }
        },
        rating: { average: 4.6, count: 180 },
        deliveryTime: { min: 25, max: 40 },
        deliveryFee: 39,
        minimumOrder: 199,
        isActive: true
      },
      {
        name: 'Chinese Wok',
        owner: restaurantOwner._id,
        description: 'Indo-Chinese fusion cuisine. Spicy noodles, fried rice, and authentic Chinese dishes with Indian twist.',
        cuisine: ['Chinese', 'Indo-Chinese', 'Asian'],
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800',
        address: {
          street: '321 Park Street',
          city: 'Kolkata',
          state: 'West Bengal',
          zipCode: '700016',
          coordinates: { lat: 22.5448, lng: 88.3426 }
        },
        phone: '+91-9876543212',
        email: 'info@chinesewok.com',
        openingHours: {
          monday: { open: '12:00', close: '23:00', isOpen: true },
          tuesday: { open: '12:00', close: '23:00', isOpen: true },
          wednesday: { open: '12:00', close: '23:00', isOpen: true },
          thursday: { open: '12:00', close: '23:00', isOpen: true },
          friday: { open: '12:00', close: '23:00', isOpen: true },
          saturday: { open: '12:00', close: '23:00', isOpen: true },
          sunday: { open: '12:00', close: '23:00', isOpen: true }
        },
        rating: { average: 4.5, count: 150 },
        deliveryTime: { min: 25, max: 45 },
        deliveryFee: 49,
        minimumOrder: 249,
        isActive: true
      },
      {
        name: 'Street Food Hub',
        owner: restaurantOwner._id,
        description: 'Authentic Indian street food. Pani puri, vada pav, pav bhaji, and more street delicacies.',
        cuisine: ['Street Food', 'Indian', 'Snacks'],
        image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800',
        address: {
          street: '654 Connaught Place',
          city: 'Delhi',
          state: 'Delhi',
          zipCode: '110001',
          coordinates: { lat: 28.6139, lng: 77.2090 }
        },
        phone: '+91-9876543213',
        email: 'info@streetfoodhub.com',
        openingHours: {
          monday: { open: '10:00', close: '23:00', isOpen: true },
          tuesday: { open: '10:00', close: '23:00', isOpen: true },
          wednesday: { open: '10:00', close: '23:00', isOpen: true },
          thursday: { open: '10:00', close: '23:00', isOpen: true },
          friday: { open: '10:00', close: '23:00', isOpen: true },
          saturday: { open: '10:00', close: '23:00', isOpen: true },
          sunday: { open: '10:00', close: '23:00', isOpen: true }
        },
        rating: { average: 4.7, count: 250 },
        deliveryTime: { min: 20, max: 35 },
        deliveryFee: 29,
        minimumOrder: 149,
        isActive: true
      },
      {
        name: 'Kebab Corner',
        owner: restaurantOwner._id,
        description: 'Tender, juicy kebabs grilled to perfection. Tandoori specialties and Mughlai cuisine.',
        cuisine: ['Mughlai', 'Kebabs', 'Tandoori'],
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800',
        address: {
          street: '987 Commercial Street',
          city: 'Hyderabad',
          state: 'Telangana',
          zipCode: '500001',
          coordinates: { lat: 17.3850, lng: 78.4867 }
        },
        phone: '+91-9876543214',
        email: 'info@kebabcorner.com',
        openingHours: {
          monday: { open: '12:00', close: '23:00', isOpen: true },
          tuesday: { open: '12:00', close: '23:00', isOpen: true },
          wednesday: { open: '12:00', close: '23:00', isOpen: true },
          thursday: { open: '12:00', close: '23:00', isOpen: true },
          friday: { open: '12:00', close: '23:00', isOpen: true },
          saturday: { open: '12:00', close: '23:00', isOpen: true },
          sunday: { open: '12:00', close: '23:00', isOpen: true }
        },
        rating: { average: 4.6, count: 170 },
        deliveryTime: { min: 30, max: 50 },
        deliveryFee: 59,
        minimumOrder: 349,
        isActive: true
      }
    ];

    const createdRestaurants = await Restaurant.insertMany(restaurants);
    console.log(`Created ${createdRestaurants.length} restaurants`);

    // Create Menu Items
    console.log('Creating menu items...');
    const menuItems = [];

    // Pizza Paradise Menu
    const pizzaParadise = createdRestaurants[0];
    menuItems.push(
      {
        restaurant: pizzaParadise._id,
        name: 'Margherita Pizza',
        description: 'Classic Italian pizza with fresh mozzarella, tomato sauce, and basil leaves.',
        category: 'Pizza',
        price: 299,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
        ingredients: ['Mozzarella', 'Tomato Sauce', 'Basil', 'Olive Oil'],
        nutritionalInfo: { calories: 250, protein: 12, carbs: 30, fat: 10 },
        tags: ['Classic', 'Vegetarian'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.6, count: 45 },
        orderCount: 120
      },
      {
        restaurant: pizzaParadise._id,
        name: 'Pepperoni Pizza',
        description: 'Traditional pepperoni pizza with mozzarella and tomato sauce.',
        category: 'Pizza',
        price: 349,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
        ingredients: ['Pepperoni', 'Mozzarella', 'Tomato Sauce'],
        nutritionalInfo: { calories: 320, protein: 15, carbs: 32, fat: 16 },
        tags: ['Popular', 'Meat'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.7, count: 80 },
        orderCount: 200
      },
      {
        restaurant: pizzaParadise._id,
        name: 'Hawaiian Pizza',
        description: 'Sweet and savory combination of ham, pineapple, and mozzarella.',
        category: 'Pizza',
        price: 379,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
        ingredients: ['Ham', 'Pineapple', 'Mozzarella', 'Tomato Sauce'],
        nutritionalInfo: { calories: 290, protein: 14, carbs: 35, fat: 12 },
        tags: ['Sweet', 'Meat'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.3, count: 35 },
        orderCount: 90
      },
      {
        restaurant: pizzaParadise._id,
        name: 'Garlic Bread',
        description: 'Crispy bread brushed with garlic butter and herbs.',
        category: 'Sides',
        price: 99,
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
        ingredients: ['Bread', 'Garlic', 'Butter', 'Herbs'],
        nutritionalInfo: { calories: 180, protein: 5, carbs: 25, fat: 8 },
        tags: ['Side', 'Vegetarian'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.5, count: 60 },
        orderCount: 150
      }
    );

    // Burger King Deluxe Menu
    const burgerKing = createdRestaurants[1];
    menuItems.push(
      {
        restaurant: burgerKing._id,
        name: 'Classic Cheeseburger',
        description: 'Juicy beef patty with cheese, lettuce, tomato, and special sauce.',
        category: 'Burgers',
        price: 199,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
        ingredients: ['Beef Patty', 'Cheese', 'Lettuce', 'Tomato', 'Bun'],
        nutritionalInfo: { calories: 450, protein: 25, carbs: 35, fat: 22 },
        tags: ['Classic', 'Meat'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.5, count: 100 },
        orderCount: 250
      },
      {
        restaurant: burgerKing._id,
        name: 'Bacon Deluxe Burger',
        description: 'Premium burger with crispy bacon, cheese, and all the fixings.',
        category: 'Burgers',
        price: 279,
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400',
        ingredients: ['Beef Patty', 'Bacon', 'Cheese', 'Lettuce', 'Tomato', 'Onion'],
        nutritionalInfo: { calories: 580, protein: 30, carbs: 38, fat: 32 },
        tags: ['Premium', 'Meat'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.6, count: 75 },
        orderCount: 180
      },
      {
        restaurant: burgerKing._id,
        name: 'Veggie Burger',
        description: 'Plant-based patty with fresh vegetables and special sauce.',
        category: 'Burgers',
        price: 229,
        image: 'https://images.unsplash.com/photo-1525059696034-4967a7290022?w=400',
        ingredients: ['Veggie Patty', 'Lettuce', 'Tomato', 'Onion', 'Bun'],
        nutritionalInfo: { calories: 320, protein: 15, carbs: 40, fat: 12 },
        tags: ['Vegetarian', 'Healthy'],
        isVegetarian: true,
        isVegan: true,
        isAvailable: true,
        rating: { average: 4.4, count: 50 },
        orderCount: 95
      },
      {
        restaurant: burgerKing._id,
        name: 'French Fries',
        description: 'Crispy golden fries with sea salt.',
        category: 'Sides',
        price: 79,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400',
        ingredients: ['Potatoes', 'Salt', 'Oil'],
        nutritionalInfo: { calories: 250, protein: 3, carbs: 35, fat: 12 },
        tags: ['Side', 'Vegetarian', 'Vegan'],
        isVegetarian: true,
        isVegan: true,
        isAvailable: true,
        rating: { average: 4.7, count: 200 },
        orderCount: 400
      }
    );

    // Sushi Master Menu
    const sushiMaster = createdRestaurants[2];
    menuItems.push(
      {
        restaurant: sushiMaster._id,
        name: 'Salmon Sashimi',
        description: 'Fresh salmon slices served with soy sauce and wasabi.',
        category: 'Sashimi',
        price: 399,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400',
        ingredients: ['Fresh Salmon', 'Soy Sauce', 'Wasabi'],
        nutritionalInfo: { calories: 180, protein: 25, carbs: 2, fat: 8 },
        tags: ['Fresh', 'Raw'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.8, count: 90 },
        orderCount: 150
      },
      {
        restaurant: sushiMaster._id,
        name: 'California Roll',
        description: 'Crab, avocado, and cucumber roll with sesame seeds.',
        category: 'Sushi Rolls',
        price: 199,
        image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400',
        ingredients: ['Crab', 'Avocado', 'Cucumber', 'Rice', 'Seaweed'],
        nutritionalInfo: { calories: 220, protein: 8, carbs: 35, fat: 6 },
        tags: ['Popular', 'Cooked'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.6, count: 120 },
        orderCount: 280
      },
      {
        restaurant: sushiMaster._id,
        name: 'Dragon Roll',
        description: 'Eel and cucumber roll topped with avocado and eel sauce.',
        category: 'Sushi Rolls',
        price: 349,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400',
        ingredients: ['Eel', 'Cucumber', 'Avocado', 'Rice', 'Eel Sauce'],
        nutritionalInfo: { calories: 280, protein: 12, carbs: 38, fat: 10 },
        tags: ['Premium', 'Cooked'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.7, count: 65 },
        orderCount: 140
      },
      {
        restaurant: sushiMaster._id,
        name: 'Miso Soup',
        description: 'Traditional Japanese soup with tofu and seaweed.',
        category: 'Soups',
        price: 79,
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
        ingredients: ['Miso Paste', 'Tofu', 'Seaweed', 'Green Onions'],
        nutritionalInfo: { calories: 50, protein: 3, carbs: 6, fat: 2 },
        tags: ['Soup', 'Vegetarian'],
        isVegetarian: true,
        isVegan: true,
        isAvailable: true,
        rating: { average: 4.5, count: 80 },
        orderCount: 200
      }
    );

    // Taco Fiesta Menu
    const tacoFiesta = createdRestaurants[3];
    menuItems.push(
      {
        restaurant: tacoFiesta._id,
        name: 'Beef Tacos (3 pcs)',
        description: 'Three soft shell tacos with seasoned beef, lettuce, cheese, and salsa.',
        category: 'Tacos',
        price: 229,
        image: 'https://images.unsplash.com/photo-1565299585323-38174c4b6a5e?w=400',
        ingredients: ['Beef', 'Tortilla', 'Lettuce', 'Cheese', 'Salsa'],
        nutritionalInfo: { calories: 380, protein: 20, carbs: 35, fat: 18 },
        tags: ['Popular', 'Meat'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.5, count: 95 },
        orderCount: 220
      },
      {
        restaurant: tacoFiesta._id,
        name: 'Chicken Burrito',
        description: 'Large flour tortilla filled with grilled chicken, rice, beans, and cheese.',
        category: 'Burritos',
        price: 259,
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400',
        ingredients: ['Chicken', 'Rice', 'Beans', 'Cheese', 'Tortilla'],
        nutritionalInfo: { calories: 520, protein: 28, carbs: 55, fat: 20 },
        tags: ['Filling', 'Meat'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.6, count: 70 },
        orderCount: 160
      },
      {
        restaurant: tacoFiesta._id,
        name: 'Vegetarian Quesadilla',
        description: 'Grilled tortilla with cheese, peppers, onions, and mushrooms.',
        category: 'Quesadillas',
        price: 199,
        image: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=400',
        ingredients: ['Tortilla', 'Cheese', 'Peppers', 'Onions', 'Mushrooms'],
        nutritionalInfo: { calories: 350, protein: 15, carbs: 40, fat: 16 },
        tags: ['Vegetarian', 'Cheesy'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.4, count: 45 },
        orderCount: 100
      },
      {
        restaurant: tacoFiesta._id,
        name: 'Nachos Supreme',
        description: 'Crispy tortilla chips topped with cheese, jalapeños, sour cream, and guacamole.',
        category: 'Appetizers',
        price: 179,
        image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400',
        ingredients: ['Tortilla Chips', 'Cheese', 'Jalapeños', 'Sour Cream', 'Guacamole'],
        nutritionalInfo: { calories: 420, protein: 12, carbs: 45, fat: 22 },
        tags: ['Shareable', 'Vegetarian'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.6, count: 85 },
        orderCount: 180
      }
    );

    // Veggie Delight Menu
    const veggieDelight = createdRestaurants[4];
    menuItems.push(
      {
        restaurant: veggieDelight._id,
        name: 'Garden Salad',
        description: 'Fresh mixed greens with tomatoes, cucumbers, carrots, and house dressing.',
        category: 'Salads',
        price: 179,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
        ingredients: ['Mixed Greens', 'Tomatoes', 'Cucumbers', 'Carrots', 'Dressing'],
        nutritionalInfo: { calories: 120, protein: 4, carbs: 15, fat: 6 },
        tags: ['Healthy', 'Vegetarian', 'Vegan'],
        isVegetarian: true,
        isVegan: true,
        isAvailable: true,
        rating: { average: 4.5, count: 60 },
        orderCount: 130
      },
      {
        restaurant: veggieDelight._id,
        name: 'Veggie Wrap',
        description: 'Whole wheat wrap filled with hummus, fresh vegetables, and sprouts.',
        category: 'Wraps',
        price: 199,
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400',
        ingredients: ['Whole Wheat Tortilla', 'Hummus', 'Lettuce', 'Tomatoes', 'Sprouts'],
        nutritionalInfo: { calories: 280, protein: 10, carbs: 42, fat: 10 },
        tags: ['Healthy', 'Vegetarian', 'Vegan'],
        isVegetarian: true,
        isVegan: true,
        isAvailable: true,
        rating: { average: 4.6, count: 55 },
        orderCount: 110
      },
      {
        restaurant: veggieDelight._id,
        name: 'Quinoa Bowl',
        description: 'Nutritious quinoa bowl with roasted vegetables, chickpeas, and tahini dressing.',
        category: 'Bowls',
        price: 279,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
        ingredients: ['Quinoa', 'Roasted Vegetables', 'Chickpeas', 'Tahini'],
        nutritionalInfo: { calories: 380, protein: 15, carbs: 55, fat: 12 },
        tags: ['Healthy', 'Vegetarian', 'Vegan', 'Protein'],
        isVegetarian: true,
        isVegan: true,
        isAvailable: true,
        rating: { average: 4.7, count: 75 },
        orderCount: 150
      },
      {
        restaurant: veggieDelight._id,
        name: 'Vegan Burger',
        description: 'Plant-based burger patty with vegan cheese, lettuce, and special sauce.',
        category: 'Burgers',
        price: 259,
        image: 'https://images.unsplash.com/photo-1525059696034-4967a7290022?w=400',
        ingredients: ['Vegan Patty', 'Vegan Cheese', 'Lettuce', 'Tomato', 'Bun'],
        nutritionalInfo: { calories: 300, protein: 18, carbs: 38, fat: 10 },
        tags: ['Vegan', 'Plant-based'],
        isVegetarian: true,
        isVegan: true,
        isAvailable: true,
        rating: { average: 4.5, count: 50 },
        orderCount: 95
      }
    );

    // Curry House Menu
    const curryHouse = createdRestaurants[5];
    menuItems.push(
      {
        restaurant: curryHouse._id,
        name: 'Butter Chicken',
        description: 'Creamy tomato-based curry with tender chicken pieces, served with basmati rice.',
        category: 'Curries',
        price: 349,
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
        ingredients: ['Chicken', 'Tomato', 'Cream', 'Spices', 'Basmati Rice'],
        nutritionalInfo: { calories: 450, protein: 30, carbs: 40, fat: 20 },
        tags: ['Popular', 'Meat', 'Spicy'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.7, count: 120 },
        orderCount: 280
      },
      {
        restaurant: curryHouse._id,
        name: 'Vegetable Biryani',
        description: 'Fragrant basmati rice cooked with mixed vegetables and aromatic spices.',
        category: 'Biryani',
        price: 299,
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
        ingredients: ['Basmati Rice', 'Mixed Vegetables', 'Spices', 'Yogurt'],
        nutritionalInfo: { calories: 380, protein: 12, carbs: 65, fat: 10 },
        tags: ['Vegetarian', 'Aromatic'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.6, count: 80 },
        orderCount: 170
      },
      {
        restaurant: curryHouse._id,
        name: 'Chicken Tikka Masala',
        description: 'Grilled chicken in a rich, creamy tomato and spice sauce.',
        category: 'Curries',
        price: 379,
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
        ingredients: ['Chicken', 'Tomato', 'Cream', 'Spices', 'Garlic'],
        nutritionalInfo: { calories: 480, protein: 32, carbs: 25, fat: 28 },
        tags: ['Premium', 'Meat', 'Spicy'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.8, count: 95 },
        orderCount: 200
      },
      {
        restaurant: curryHouse._id,
        name: 'Garlic Naan',
        description: 'Fresh baked bread brushed with garlic butter.',
        category: 'Bread',
        price: 79,
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
        ingredients: ['Flour', 'Garlic', 'Butter', 'Yogurt'],
        nutritionalInfo: { calories: 200, protein: 6, carbs: 32, fat: 6 },
        tags: ['Side', 'Vegetarian'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.7, count: 150 },
        orderCount: 320
      }
    );

    // Biryani Express Menu
    const biryaniExpress = createdRestaurants[6];
    menuItems.push(
      {
        restaurant: biryaniExpress._id,
        name: 'Hyderabadi Chicken Biryani',
        description: 'Fragrant basmati rice layered with tender chicken, aromatic spices, and fried onions.',
        category: 'Biryani',
        price: 329,
        image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400',
        ingredients: ['Basmati Rice', 'Chicken', 'Spices', 'Yogurt', 'Onions'],
        nutritionalInfo: { calories: 520, protein: 35, carbs: 60, fat: 18 },
        tags: ['Popular', 'Meat', 'Spicy'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.8, count: 150 },
        orderCount: 350
      },
      {
        restaurant: biryaniExpress._id,
        name: 'Mutton Biryani',
        description: 'Royal biryani with succulent mutton pieces, slow-cooked with premium spices.',
        category: 'Biryani',
        price: 399,
        image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400',
        ingredients: ['Basmati Rice', 'Mutton', 'Spices', 'Yogurt', 'Saffron'],
        nutritionalInfo: { calories: 580, protein: 40, carbs: 62, fat: 22 },
        tags: ['Premium', 'Meat'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.9, count: 120 },
        orderCount: 280
      },
      {
        restaurant: biryaniExpress._id,
        name: 'Veg Biryani',
        description: 'Aromatic basmati rice with mixed vegetables, spices, and herbs.',
        category: 'Biryani',
        price: 249,
        image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400',
        ingredients: ['Basmati Rice', 'Mixed Vegetables', 'Spices', 'Yogurt'],
        nutritionalInfo: { calories: 380, protein: 12, carbs: 65, fat: 10 },
        tags: ['Vegetarian', 'Aromatic'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.6, count: 90 },
        orderCount: 200
      },
      {
        restaurant: biryaniExpress._id,
        name: 'Egg Biryani',
        description: 'Delicious biryani with boiled eggs, basmati rice, and aromatic spices.',
        category: 'Biryani',
        price: 199,
        image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400',
        ingredients: ['Basmati Rice', 'Eggs', 'Spices', 'Yogurt', 'Onions'],
        nutritionalInfo: { calories: 420, protein: 18, carbs: 58, fat: 14 },
        tags: ['Vegetarian', 'Protein'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.5, count: 75 },
        orderCount: 150
      },
      {
        restaurant: biryaniExpress._id,
        name: 'Raita',
        description: 'Cool yogurt with cucumber and mint, perfect accompaniment to biryani.',
        category: 'Sides',
        price: 59,
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
        ingredients: ['Yogurt', 'Cucumber', 'Mint', 'Spices'],
        nutritionalInfo: { calories: 80, protein: 4, carbs: 8, fat: 3 },
        tags: ['Side', 'Vegetarian'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.4, count: 100 },
        orderCount: 250
      }
    );

    // South Indian Delights Menu
    const southIndian = createdRestaurants[7];
    menuItems.push(
      {
        restaurant: southIndian._id,
        name: 'Masala Dosa',
        description: 'Crispy golden dosa filled with spiced potato masala, served with sambar and chutney.',
        category: 'Dosa',
        price: 99,
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
        ingredients: ['Rice', 'Urad Dal', 'Potato', 'Spices', 'Oil'],
        nutritionalInfo: { calories: 280, protein: 8, carbs: 45, fat: 10 },
        tags: ['Popular', 'Vegetarian', 'Crispy'],
        isVegetarian: true,
        isVegan: true,
        isAvailable: true,
        rating: { average: 4.7, count: 200 },
        orderCount: 450
      },
      {
        restaurant: southIndian._id,
        name: 'Idli Sambar',
        description: 'Soft, fluffy idlis served with hot sambar and coconut chutney.',
        category: 'Idli',
        price: 79,
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
        ingredients: ['Rice', 'Urad Dal', 'Sambar', 'Chutney'],
        nutritionalInfo: { calories: 180, protein: 6, carbs: 32, fat: 3 },
        tags: ['Healthy', 'Vegetarian', 'Vegan'],
        isVegetarian: true,
        isVegan: true,
        isAvailable: true,
        rating: { average: 4.6, count: 180 },
        orderCount: 380
      },
      {
        restaurant: southIndian._id,
        name: 'Uttapam',
        description: 'Thick, savory pancake topped with onions, tomatoes, and green chilies.',
        category: 'Uttapam',
        price: 89,
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
        ingredients: ['Rice', 'Urad Dal', 'Onions', 'Tomatoes', 'Chilies'],
        nutritionalInfo: { calories: 220, protein: 7, carbs: 38, fat: 5 },
        tags: ['Vegetarian', 'Vegan'],
        isVegetarian: true,
        isVegan: true,
        isAvailable: true,
        rating: { average: 4.5, count: 120 },
        orderCount: 220
      },
      {
        restaurant: southIndian._id,
        name: 'Vada',
        description: 'Crispy, golden lentil donuts served with sambar and chutney.',
        category: 'Vada',
        price: 69,
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
        ingredients: ['Urad Dal', 'Spices', 'Curry Leaves'],
        nutritionalInfo: { calories: 150, protein: 6, carbs: 20, fat: 5 },
        tags: ['Vegetarian', 'Vegan', 'Crispy'],
        isVegetarian: true,
        isVegan: true,
        isAvailable: true,
        rating: { average: 4.6, count: 150 },
        orderCount: 280
      },
      {
        restaurant: southIndian._id,
        name: 'Pongal',
        description: 'Comforting rice and lentil porridge, perfect for breakfast.',
        category: 'Breakfast',
        price: 79,
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
        ingredients: ['Rice', 'Moong Dal', 'Pepper', 'Ghee'],
        nutritionalInfo: { calories: 200, protein: 7, carbs: 35, fat: 6 },
        tags: ['Vegetarian', 'Comfort Food'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.5, count: 90 },
        orderCount: 150
      }
    );

    // Chinese Wok Menu
    const chineseWok = createdRestaurants[8];
    menuItems.push(
      {
        restaurant: chineseWok._id,
        name: 'Hakka Noodles',
        description: 'Stir-fried noodles with vegetables and Indo-Chinese spices.',
        category: 'Noodles',
        price: 149,
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
        ingredients: ['Noodles', 'Vegetables', 'Soy Sauce', 'Spices'],
        nutritionalInfo: { calories: 380, protein: 12, carbs: 55, fat: 12 },
        tags: ['Popular', 'Vegetarian'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.6, count: 180 },
        orderCount: 320
      },
      {
        restaurant: chineseWok._id,
        name: 'Chicken Fried Rice',
        description: 'Fragrant basmati rice stir-fried with chicken, vegetables, and Chinese spices.',
        category: 'Fried Rice',
        price: 179,
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
        ingredients: ['Rice', 'Chicken', 'Vegetables', 'Soy Sauce', 'Egg'],
        nutritionalInfo: { calories: 420, protein: 22, carbs: 58, fat: 14 },
        tags: ['Popular', 'Meat'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.7, count: 200 },
        orderCount: 380
      },
      {
        restaurant: chineseWok._id,
        name: 'Gobi Manchurian',
        description: 'Crispy cauliflower florets tossed in spicy, tangy Manchurian sauce.',
        category: 'Appetizers',
        price: 159,
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
        ingredients: ['Cauliflower', 'Flour', 'Soy Sauce', 'Ginger', 'Garlic'],
        nutritionalInfo: { calories: 280, protein: 8, carbs: 35, fat: 12 },
        tags: ['Vegetarian', 'Spicy'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.8, count: 150 },
        orderCount: 280
      },
      {
        restaurant: chineseWok._id,
        name: 'Chilli Chicken',
        description: 'Crispy chicken pieces tossed in spicy, tangy chili sauce.',
        category: 'Appetizers',
        price: 199,
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
        ingredients: ['Chicken', 'Bell Peppers', 'Onions', 'Chili Sauce'],
        nutritionalInfo: { calories: 350, protein: 25, carbs: 25, fat: 18 },
        tags: ['Meat', 'Spicy'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.7, count: 170 },
        orderCount: 300
      },
      {
        restaurant: chineseWok._id,
        name: 'Veg Spring Rolls',
        description: 'Crispy rolls filled with vegetables, served with sweet and sour sauce.',
        category: 'Appetizers',
        price: 129,
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
        ingredients: ['Cabbage', 'Carrots', 'Spring Onions', 'Wrappers'],
        nutritionalInfo: { calories: 220, protein: 5, carbs: 32, fat: 8 },
        tags: ['Vegetarian', 'Crispy'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.5, count: 120 },
        orderCount: 200
      }
    );

    // Street Food Hub Menu
    const streetFood = createdRestaurants[9];
    menuItems.push(
      {
        restaurant: streetFood._id,
        name: 'Pani Puri (6 pcs)',
        description: 'Crispy puris filled with spiced water, tamarind chutney, and chickpeas.',
        category: 'Street Food',
        price: 59,
        image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400',
        ingredients: ['Puri', 'Spiced Water', 'Tamarind', 'Chickpeas'],
        nutritionalInfo: { calories: 120, protein: 3, carbs: 22, fat: 3 },
        tags: ['Popular', 'Vegetarian', 'Vegan'],
        isVegetarian: true,
        isVegan: true,
        isAvailable: true,
        rating: { average: 4.8, count: 300 },
        orderCount: 600
      },
      {
        restaurant: streetFood._id,
        name: 'Vada Pav',
        description: 'Mumbai\'s favorite street food - spiced potato fritter in a bun with chutneys.',
        category: 'Street Food',
        price: 39,
        image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400',
        ingredients: ['Potato', 'Pav', 'Green Chutney', 'Garlic Chutney'],
        nutritionalInfo: { calories: 250, protein: 6, carbs: 38, fat: 10 },
        tags: ['Popular', 'Vegetarian'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.7, count: 250 },
        orderCount: 500
      },
      {
        restaurant: streetFood._id,
        name: 'Pav Bhaji',
        description: 'Spiced vegetable curry served with buttered pav buns.',
        category: 'Street Food',
        price: 99,
        image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400',
        ingredients: ['Mixed Vegetables', 'Butter', 'Pav', 'Spices'],
        nutritionalInfo: { calories: 380, protein: 10, carbs: 45, fat: 18 },
        tags: ['Popular', 'Vegetarian'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.6, count: 200 },
        orderCount: 380
      },
      {
        restaurant: streetFood._id,
        name: 'Dahi Puri (6 pcs)',
        description: 'Crispy puris filled with yogurt, sweet chutney, and spices.',
        category: 'Street Food',
        price: 69,
        image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400',
        ingredients: ['Puri', 'Yogurt', 'Sweet Chutney', 'Sev'],
        nutritionalInfo: { calories: 180, protein: 5, carbs: 28, fat: 6 },
        tags: ['Vegetarian', 'Sweet'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.6, count: 150 },
        orderCount: 250
      },
      {
        restaurant: streetFood._id,
        name: 'Samosa (2 pcs)',
        description: 'Crispy fried pastries filled with spiced potatoes and peas.',
        category: 'Street Food',
        price: 49,
        image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400',
        ingredients: ['Potato', 'Peas', 'Flour', 'Spices'],
        nutritionalInfo: { calories: 200, protein: 5, carbs: 28, fat: 8 },
        tags: ['Vegetarian', 'Crispy'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.5, count: 180 },
        orderCount: 320
      }
    );

    // Kebab Corner Menu
    const kebabCorner = createdRestaurants[10];
    menuItems.push(
      {
        restaurant: kebabCorner._id,
        name: 'Chicken Seekh Kebab',
        description: 'Minced chicken kebabs grilled on skewers, marinated with aromatic spices.',
        category: 'Kebabs',
        price: 249,
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
        ingredients: ['Chicken', 'Spices', 'Ginger', 'Garlic', 'Onions'],
        nutritionalInfo: { calories: 320, protein: 28, carbs: 8, fat: 18 },
        tags: ['Popular', 'Meat', 'Grilled'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.7, count: 180 },
        orderCount: 350
      },
      {
        restaurant: kebabCorner._id,
        name: 'Tandoori Chicken',
        description: 'Chicken marinated in yogurt and spices, cooked in tandoor.',
        category: 'Tandoori',
        price: 299,
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
        ingredients: ['Chicken', 'Yogurt', 'Spices', 'Lemon'],
        nutritionalInfo: { calories: 280, protein: 32, carbs: 5, fat: 14 },
        tags: ['Popular', 'Meat', 'Grilled'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.8, count: 200 },
        orderCount: 400
      },
      {
        restaurant: kebabCorner._id,
        name: 'Paneer Tikka',
        description: 'Cubes of paneer marinated and grilled to perfection.',
        category: 'Kebabs',
        price: 199,
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
        ingredients: ['Paneer', 'Bell Peppers', 'Onions', 'Spices'],
        nutritionalInfo: { calories: 250, protein: 18, carbs: 12, fat: 15 },
        tags: ['Vegetarian', 'Grilled'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.6, count: 150 },
        orderCount: 280
      },
      {
        restaurant: kebabCorner._id,
        name: 'Mutton Seekh Kebab',
        description: 'Tender minced mutton kebabs, spiced and grilled on skewers.',
        category: 'Kebabs',
        price: 329,
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
        ingredients: ['Mutton', 'Spices', 'Ginger', 'Garlic'],
        nutritionalInfo: { calories: 380, protein: 32, carbs: 8, fat: 24 },
        tags: ['Premium', 'Meat', 'Grilled'],
        isVegetarian: false,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.7, count: 120 },
        orderCount: 200
      },
      {
        restaurant: kebabCorner._id,
        name: 'Butter Naan',
        description: 'Soft, buttery naan bread, perfect with kebabs.',
        category: 'Bread',
        price: 49,
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
        ingredients: ['Flour', 'Butter', 'Yogurt'],
        nutritionalInfo: { calories: 180, protein: 5, carbs: 30, fat: 5 },
        tags: ['Side', 'Vegetarian'],
        isVegetarian: true,
        isVegan: false,
        isAvailable: true,
        rating: { average: 4.5, count: 200 },
        orderCount: 400
      }
    );

    const createdMenuItems = await MenuItem.insertMany(menuItems);
    console.log(`Created ${createdMenuItems.length} menu items`);

    // Update restaurants with menu items
    for (let i = 0; i < createdRestaurants.length; i++) {
      const restaurant = createdRestaurants[i];
      const restaurantMenuItems = createdMenuItems.filter(
        item => item.restaurant.toString() === restaurant._id.toString()
      );
      restaurant.menu = restaurantMenuItems.map(item => item._id);
      await restaurant.save();
    }

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📝 Login Credentials:');
    console.log('Admin: admin@foodon.com / admin123');
    console.log('Restaurant Owner: owner@foodon.com / owner123');
    console.log('Regular User: user@foodon.com / user123');
    console.log('\n🍔 Created:');
    console.log(`- ${createdRestaurants.length} Restaurants`);
    console.log(`- ${createdMenuItems.length} Menu Items`);
    console.log(`- 3 Users (Admin, Restaurant Owner, Regular User)`);
    console.log('\n💰 All prices are in Indian Rupees (₹)');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();

