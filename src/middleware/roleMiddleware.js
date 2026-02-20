const ResponseHandler = require('../utils/responseHandler');

/**
 * Role-based authorization middleware
 * Usage: roleMiddleware('admin')
 */
const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    // Check if user is authenticated (should be set by authMiddleware)
    if (!req.user) {
      return ResponseHandler.unauthorized(res, 'User not authenticated');
    }

    // Check if user's role is allowed
    if (!allowedRoles.includes(req.user.role)) {
      return ResponseHandler.forbidden(
        res,
        `Access denied. Required role: ${allowedRoles.join(' or ')}`
      );
    }

    next();
  };
};

module.exports = roleMiddleware;
