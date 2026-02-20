const express = require('express');
const router = express.Router();
const {
  getStats,
  getAllUsers,
  markPoliceNotified,
  getUserSosHistory,
} = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// All admin routes require authentication and admin role
router.use(authMiddleware);
router.use(roleMiddleware('admin'));

/**
 * @route   GET /api/admin/stats
 * @desc    Get dashboard statistics
 * @access  Private (Admin)
 */
router.get('/stats', getStats);

/**
 * @route   GET /api/admin/users
 * @desc    Get all users
 * @access  Private (Admin)
 */
router.get('/users', getAllUsers);

/**
 * @route   PATCH /api/admin/mark-police-notified/:sosId
 * @desc    Mark police as notified for SOS event
 * @access  Private (Admin)
 */
router.patch('/mark-police-notified/:sosId', markPoliceNotified);

/**
 * @route   GET /api/admin/user/:userId/sos-history
 * @desc    Get SOS history for a specific user
 * @access  Private (Admin)
 */
router.get('/user/:userId/sos-history', getUserSosHistory);

module.exports = router;
