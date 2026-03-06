const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  // Use a secure default that works for development
  const secret = process.env.JWT_SECRET || 'dev_secret_key_12345_change_in_production';
  
  try {
    return jwt.sign({ id }, secret, {
      expiresIn: process.env.JWT_EXPIRE || '7d'
    });
  } catch (error) {
    console.error('Error generating token:', error);
    throw new Error('Failed to generate authentication token');
  }
};

module.exports = generateToken;

