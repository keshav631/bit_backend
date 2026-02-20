const express = require('express');
const router = express.Router();
const {
  startSos,
  updateLocation,
  resolveSos,
  getActiveSos,
  getResolvedSos,
  getMySos,
  markPoliceNotified,
} = require('../controllers/sosController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const { validateMiddleware } = require('../middleware/validateMiddleware');

/**
 * @route   POST /api/sos/start
 * @desc    Start a new SOS event
 * @access  Private (User)
 */
router.post(
  '/start',
  authMiddleware,
  validateMiddleware(['latitude', 'longitude']),
  startSos
);

/**
 * @route   POST /api/sos/update-location
 * @desc    Update location for an active SOS
 * @access  Private (User)
 */
router.post(
  '/update-location',
  authMiddleware,
  validateMiddleware(['sosId', 'latitude', 'longitude']),
  updateLocation
);

/**
 * @route   POST /api/sos/resolve
 * @desc    Resolve an SOS event
 * @access  Private (User/Admin)
 */
router.post(
  '/resolve',
  authMiddleware,
  validateMiddleware(['sosId']),
  resolveSos
);

/**
 * @route   GET /api/sos/active
 * @desc    Get all active SOS events
 * @access  Private (Admin)
 */
router.get(
  '/active',
  authMiddleware,
  roleMiddleware('admin'),
  getActiveSos
);

/**
 * @route   GET /api/sos/resolved
 * @desc    Get resolved SOS events
 * @access  Private (Admin)
 */
router.get(
  '/resolved',
  authMiddleware,
  roleMiddleware('admin'),
  getResolvedSos
);

/**
 * @route   GET /api/sos/my-sos
 * @desc    Get user's own SOS events
 * @access  Private (User)
 */
router.get('/my-sos', authMiddleware, getMySos);

/**
 * @route   PATCH /api/sos/:sosId/police-notified
 * @desc    Mark police as notified
 * @access  Private (Admin)
 */
router.patch(
  '/:sosId/police-notified',
  authMiddleware,
  roleMiddleware('admin'),
  markPoliceNotified
);

module.exports = router;
