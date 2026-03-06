// Quick setup checker script
require('dotenv').config();

console.log('\n🔍 Checking Backend Setup...\n');

const checks = {
  'MongoDB URI': process.env.MONGODB_URI || '⚠️  NOT SET (will use default: mongodb://localhost:27017/foodon)',
  'JWT Secret': process.env.JWT_SECRET ? '✅ SET' : '⚠️  NOT SET (will use default - not recommended for production)',
  'Port': process.env.PORT || '5000 (default)',
  'Frontend URL': process.env.FRONTEND_URL || 'http://localhost:3000 (default)',
};

Object.entries(checks).forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});

console.log('\n📝 To fix issues:');
console.log('1. Create a .env file in the backend directory');
console.log('2. Add at minimum:');
console.log('   MONGODB_URI=your_mongodb_connection_string');
console.log('   JWT_SECRET=any_random_string_here');
console.log('\n');

// Test MongoDB connection
const mongoose = require('mongoose');
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/foodon';

console.log('🔌 Testing MongoDB connection...');
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MongoDB connection successful!\n');
  process.exit(0);
})
.catch(err => {
  console.error('❌ MongoDB connection failed!');
  console.error('Error:', err.message);
  console.error('\n💡 Solutions:');
  console.error('1. Make sure MongoDB is running');
  console.error('2. Check your MONGODB_URI in .env file');
  console.error('3. For MongoDB Atlas: Check IP whitelist and credentials\n');
  process.exit(1);
});


