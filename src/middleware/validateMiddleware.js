const ResponseHandler = require('../utils/responseHandler');

/**
 * Validation middleware factory
 * Validates required fields in request body
 */
const validateMiddleware = (requiredFields = []) => {
  return (req, res, next) => {
    const errors = [];

    // Check each required field
    requiredFields.forEach((field) => {
      if (req.body[field] === undefined || req.body[field] === null || req.body[field] === '') {
        errors.push(`${field} is required`);
      }
    });

    if (errors.length > 0) {
      return ResponseHandler.validationError(res, errors);
    }

    next();
  };
};

/**
 * Validate ObjectId format
 */
const validateObjectId = (paramName = 'id') => {
  return (req, res, next) => {
    const id = req.params[paramName];
    
    // MongoDB ObjectId regex pattern
    const objectIdPattern = /^[0-9a-fA-F]{24}$/;

    if (!objectIdPattern.test(id)) {
      return ResponseHandler.validationError(res, [`Invalid ${paramName} format`]);
    }

    next();
  };
};

module.exports = {
  validateMiddleware,
  validateObjectId,
};
