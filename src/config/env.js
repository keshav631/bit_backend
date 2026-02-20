const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const env = {
  PORT: process.env.PORT || 5000,
  MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/women-safety',
  JWT_SECRET: process.env.JWT_SECRET || 'fallback-secret-key',
  NODE_ENV: process.env.NODE_ENV || 'development',
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3001',
};

// Validate critical environment variables
if (!process.env.JWT_SECRET && env.NODE_ENV === 'production') {
  console.warn('⚠️  WARNING: JWT_SECRET not set in production!');
}

if (!process.env.MONGO_URI && env.NODE_ENV === 'production') {
  console.warn('⚠️  WARNING: MONGO_URI not set in production!');
}

module.exports = env;
