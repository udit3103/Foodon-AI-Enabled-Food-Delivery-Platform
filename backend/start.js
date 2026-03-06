// Enhanced server startup with better error handling
require('dotenv').config();
const mongoose = require('mongoose');

console.log('\n🚀 Starting Foodon Backend Server...\n');

// Check critical environment variables
const checks = {
  'MongoDB URI': process.env.MONGODB_URI || '⚠️  Using default (mongodb://localhost:27017/foodon)',
  'JWT Secret': process.env.JWT_SECRET ? '✅ Set' : '⚠️  Using default (change for production)',
  'Port': process.env.PORT || '5000 (default)',
};

console.log('📋 Configuration:');
Object.entries(checks).forEach(([key, value]) => {
  console.log(`   ${key}: ${value}`);
});
console.log('');

// Test MongoDB connection before starting server
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/foodon';

console.log('🔌 Testing MongoDB connection...');
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000,
})
.then(() => {
  console.log('✅ MongoDB connection successful!\n');
  // Start the server
  require('./server.js');
})
.catch(err => {
  console.error('❌ MongoDB connection failed!');
  console.error(`   Error: ${err.message}\n`);
  console.error('💡 Solutions:');
  console.error('   1. For local MongoDB: Make sure MongoDB is installed and running');
  console.error('   2. For MongoDB Atlas:');
  console.error('      - Get free account at: https://www.mongodb.com/cloud/atlas');
  console.error('      - Create a cluster (free tier)');
  console.error('      - Get connection string and add to .env file');
  console.error('      - Whitelist IP: 0.0.0.0/0 (for development)\n');
  console.error('⚠️  Starting server anyway, but database operations will fail...\n');
  // Start server anyway - user can fix MongoDB later
  require('./server.js');
});


