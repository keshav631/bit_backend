const User = require('../models/User');
const SosEvent = require('../models/SosEvent');
const ResponseHandler = require('../utils/responseHandler');
const Logger = require('../utils/logger');

/**
 * @route   GET /api/admin/stats
 * @desc    Get dashboard statistics
 * @access  Private (Admin)
 */
const getStats = async (req, res, next) => {
  try {
    // Count total users (exclude admins)
    const totalUsers = await User.countDocuments({ role: 'user' });

    // Count active SOS events
    const activeSosCount = await SosEvent.countDocuments({ status: 'active' });

    // Count total resolved SOS events
    const resolvedSosCount = await SosEvent.countDocuments({ status: 'resolved' });

    // Get recent activity (last 24 hours)
    const last24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const recentSosCount = await SosEvent.countDocuments({
      startTime: { $gte: last24Hours },
    });

    const stats = {
      totalUsers,
      activeSosCount,
      resolvedSosCount,
      recentSosCount,
    };

    Logger.info('Admin stats retrieved');

    return ResponseHandler.success(res, stats, 'Statistics retrieved successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/users
 * @desc    Get all users
 * @access  Private (Admin)
 */
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({ role: 'user' })
      .select('-password')
      .sort({ createdAt: -1 });

    Logger.info(`Retrieved ${users.length} users`);

    return ResponseHandler.success(res, users, 'Users retrieved successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/mark-police-notified/:sosId
 * @desc    Mark police as notified for SOS event
 * @access  Private (Admin)
 */
const markPoliceNotified = async (req, res, next) => {
  try {
    const { sosId } = req.params;

    const sosEvent = await SosEvent.findById(sosId);

    if (!sosEvent) {
      return ResponseHandler.notFound(res, 'SOS event not found');
    }

    sosEvent.policeNotified = true;
    await sosEvent.save();

    Logger.success(`Police marked as notified for SOS: ${sosId} by admin: ${req.user.email}`);

    // Emit socket event
    if (req.app.get('io')) {
      const io = req.app.get('io');
      io.to('admin-room').emit('police-notified', {
        sosId: sosEvent._id,
        policeNotified: true,
      });
      Logger.socket('police-notified', `Emitted for SOS: ${sosId}`);
    }

    return ResponseHandler.success(res, { sosEvent }, 'Police notification status updated');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/user/:userId/sos-history
 * @desc    Get SOS history for a specific user
 * @access  Private (Admin)
 */
const getUserSosHistory = async (req, res, next) => {
  try {
    const { userId } = req.params;

    // Check if user exists
    const user = await User.findById(userId).select('-password');
    if (!user) {
      return ResponseHandler.notFound(res, 'User not found');
    }

    // Get all SOS events for this user
    const sosEvents = await SosEvent.find({ user: userId })
      .sort({ startTime: -1 })
      .populate('user', 'name email');

    Logger.info(`Retrieved SOS history for user: ${userId}`);

    return ResponseHandler.success(
      res,
      { user, sosEvents },
      'User SOS history retrieved successfully'
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStats,
  getAllUsers,
  markPoliceNotified,
  getUserSosHistory,
};
