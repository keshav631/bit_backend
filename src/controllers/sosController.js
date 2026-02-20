const SosEvent = require('../models/SosEvent');
const ResponseHandler = require('../utils/responseHandler');
const Logger = require('../utils/logger');

/**
 * @route   POST /api/sos/start
 * @desc    Start a new SOS event
 * @access  Private (User)
 */
const startSos = async (req, res, next) => {
  try {
    const { latitude, longitude, batteryLevel, mode, isSilent } = req.body;
    const userId = req.user.userId;

    // Create SOS event
    const sosEvent = await SosEvent.create({
      user: userId,
      mode: mode || 'manual',
      isSilent: isSilent || false,
      location: {
        type: 'Point',
        coordinates: [longitude, latitude], // GeoJSON format [lng, lat]
      },
      locationHistory: [
        {
          latitude,
          longitude,
          batteryLevel,
          timestamp: new Date(),
        },
      ],
    });

    // Populate user details
    await sosEvent.populate('user', 'name email');

    Logger.success(`SOS started by user: ${req.user.email} | SOS ID: ${sosEvent._id}`);

    // Emit socket event to admin room
    if (req.app.get('io')) {
      const io = req.app.get('io');
      io.to('admin-room').emit('new-sos', {
        _id: sosEvent._id,
        user: sosEvent.user,
        location: sosEvent.location,
        mode: sosEvent.mode,
        isSilent: sosEvent.isSilent,
        policeNotified: sosEvent.policeNotified,
        startTime: sosEvent.startTime,
        isActive: true,
      });
      Logger.socket('new-sos', `Emitted to admin-room for SOS: ${sosEvent._id}`);
    }

    return ResponseHandler.success(
      res,
      { sosId: sosEvent._id, sosEvent },
      'SOS started successfully',
      201
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/sos/update-location
 * @desc    Update location for an active SOS
 * @access  Private (User)
 */
const updateLocation = async (req, res, next) => {
  try {
    const { sosId, latitude, longitude, batteryLevel } = req.body;
    const userId = req.user.userId;

    // Find SOS event
    const sosEvent = await SosEvent.findById(sosId);

    if (!sosEvent) {
      return ResponseHandler.notFound(res, 'SOS event not found');
    }

    // Verify ownership
    if (sosEvent.user.toString() !== userId.toString()) {
      return ResponseHandler.forbidden(res, 'You can only update your own SOS events');
    }

    // Check if SOS is still active
    if (sosEvent.status !== 'active') {
      return ResponseHandler.error(res, 'Cannot update resolved SOS event', 400);
    }

    // Update location
    await sosEvent.addLocationUpdate(latitude, longitude, batteryLevel);

    Logger.info(`Location updated for SOS: ${sosId}`);

    // Emit socket event
    if (req.app.get('io')) {
      const io = req.app.get('io');
      io.to('admin-room').emit('location-update', {
        sosId: sosEvent._id,
        location: {
          type: 'Point',
          coordinates: [longitude, latitude],
        },
      });
      Logger.socket('location-update', `Emitted for SOS: ${sosId}`);
    }

    return ResponseHandler.success(res, { sosEvent }, 'Location updated successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/sos/resolve
 * @desc    Resolve an SOS event (User or Admin)
 * @access  Private
 */
const resolveSos = async (req, res, next) => {
  try {
    const { sosId } = req.body;
    const userId = req.user.userId;
    const userRole = req.user.role;

    // Find SOS event
    const sosEvent = await SosEvent.findById(sosId);

    if (!sosEvent) {
      return ResponseHandler.notFound(res, 'SOS event not found');
    }

    // Check authorization (user can only resolve own SOS, admin can resolve any)
    if (userRole !== 'admin' && sosEvent.user.toString() !== userId.toString()) {
      return ResponseHandler.forbidden(res, 'You can only resolve your own SOS events');
    }

    // Check if already resolved
    if (sosEvent.status === 'resolved') {
      return ResponseHandler.error(res, 'SOS event is already resolved', 400);
    }

    // Resolve SOS
    await sosEvent.resolve();

    Logger.success(`SOS resolved: ${sosId} by ${req.user.email}`);

    // Emit socket event
    if (req.app.get('io')) {
      const io = req.app.get('io');
      io.to('admin-room').emit('sos-resolved', {
        sosId: sosEvent._id,
      });
      Logger.socket('sos-resolved', `Emitted for SOS: ${sosId}`);
    }

    return ResponseHandler.success(res, { sosEvent }, 'SOS resolved successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/sos/active
 * @desc    Get all active SOS events
 * @access  Private (Admin)
 */
const getActiveSos = async (req, res, next) => {
  try {
    const activeSosEvents = await SosEvent.getActiveEvents();

    Logger.info(`Retrieved ${activeSosEvents.length} active SOS events`);

    return ResponseHandler.success(
      res,
      activeSosEvents,
      'Active SOS events retrieved successfully'
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/sos/resolved
 * @desc    Get resolved SOS events
 * @access  Private (Admin)
 */
const getResolvedSos = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const resolvedSosEvents = await SosEvent.getResolvedEvents(limit);

    Logger.info(`Retrieved ${resolvedSosEvents.length} resolved SOS events`);

    return ResponseHandler.success(
      res,
      resolvedSosEvents,
      'Resolved SOS events retrieved successfully'
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/sos/my-sos
 * @desc    Get user's own SOS events
 * @access  Private (User)
 */
const getMySos = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const status = req.query.status; // Optional filter

    const query = { user: userId };
    if (status) {
      query.status = status;
    }

    const sosEvents = await SosEvent.find(query).sort({ startTime: -1 });

    return ResponseHandler.success(res, sosEvents, 'Your SOS events retrieved successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/sos/:sosId/police-notified
 * @desc    Mark police as notified for an SOS event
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

    Logger.success(`Police marked as notified for SOS: ${sosId}`);

    return ResponseHandler.success(res, { sosEvent }, 'Police notification status updated');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  startSos,
  updateLocation,
  resolveSos,
  getActiveSos,
  getResolvedSos,
  getMySos,
  markPoliceNotified,
};
