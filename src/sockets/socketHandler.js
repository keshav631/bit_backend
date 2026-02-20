const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');
const Logger = require('../utils/logger');

/**
 * Initialize Socket.IO handlers
 * @param {SocketIO.Server} io - Socket.IO server instance
 */
const initializeSocketHandlers = (io) => {
  io.use((socket, next) => {
    // Authentication middleware for socket connections
    const token = socket.handshake.auth.token || socket.handshake.headers.authorization;

    if (!token) {
      Logger.error('Socket connection rejected: No token provided');
      return next(new Error('Authentication error: No token provided'));
    }

    try {
      const tokenValue = token.startsWith('Bearer ') ? token.slice(7) : token;
      const decoded = jwt.verify(tokenValue, JWT_SECRET);
      socket.user = decoded; // Attach user info to socket
      next();
    } catch (error) {
      Logger.error(`Socket authentication failed: ${error.message}`);
      return next(new Error('Authentication error: Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    Logger.socket('connected', `User: ${socket.user.email} | Socket ID: ${socket.id}`);

    // If admin, join admin room for real-time SOS updates
    if (socket.user.role === 'admin') {
      socket.join('admin-room');
      Logger.socket('admin-joined', `Admin ${socket.user.email} joined admin-room`);
    }

    // Handle disconnect
    socket.on('disconnect', (reason) => {
      Logger.socket(
        'disconnected',
        `User: ${socket.user.email} | Reason: ${reason} | Socket ID: ${socket.id}`
      );
    });

    // Custom event: Admin requests active SOS list on connect
    socket.on('request-active-sos', async () => {
      if (socket.user.role !== 'admin') {
        return socket.emit('error', { message: 'Unauthorized' });
      }

      try {
        const SosEvent = require('../models/SosEvent');
        const activeSosEvents = await SosEvent.getActiveEvents();
        socket.emit('active-sos-list', activeSosEvents);
        Logger.socket('active-sos-list', `Sent to ${socket.user.email}`);
      } catch (error) {
        Logger.error(`Error fetching active SOS: ${error.message}`);
        socket.emit('error', { message: 'Failed to fetch active SOS events' });
      }
    });

    // Custom event: Ping/Pong for connection health check
    socket.on('ping', () => {
      socket.emit('pong', { timestamp: Date.now() });
    });
  });

  Logger.success('Socket.IO handlers initialized');
};

module.exports = initializeSocketHandlers;
