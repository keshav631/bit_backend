const jwt = require('jsonwebtoken');
const env = require('../config/env');
const ResponseHandler = require('../utils/responseHandler');
const User = require('../models/User');

/**
 * Authentication middleware - Verify JWT token
 */
const authMiddleware = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return ResponseHandler.unauthorized(res, 'No token provided');
    }

    // Extract token
    const token = authHeader.split(' ')[1];

    if (!token) {
      return ResponseHandler.unauthorized(res, 'Invalid token format');
    }

    // Verify token
    const decoded = jwt.verify(token, env.JWT_SECRET);

    // Check if user still exists
    const user = await User.findById(decoded.userId).select('-password');

    if (!user) {
      return ResponseHandler.unauthorized(res, 'User not found');
    }

    // Attach user to request
    req.user = {
      userId: user._id,
      email: user.email,
      role: user.role,
      name: user.name,
    };

    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return ResponseHandler.unauthorized(res, 'Invalid token');
    }
    if (error.name === 'TokenExpiredError') {
      return ResponseHandler.unauthorized(res, 'Token expired');
    }
    return ResponseHandler.error(res, 'Authentication failed', 401);
  }
};

module.exports = authMiddleware;
