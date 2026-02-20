const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const morgan = require('morgan');

const { PORT, NODE_ENV } = require('./config/env');
const connectDB = require('./config/db');
const Logger = require('./utils/logger');
const { errorMiddleware } = require('./middleware/errorMiddleware');
const initializeSocketHandlers = require('./sockets/socketHandler');

// Import routes
const authRoutes = require('./routes/authRoutes');
const sosRoutes = require('./routes/sosRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Initialize Express app
const app = express();

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO with CORS
const io = new Server(server, {
  cors: {
    origin: ['http://localhost:3001', 'http://localhost:3000'], // Admin portal and mobile app origins
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Make io accessible in routes via req.app.get('io')
app.set('io', io);

// Connect to Database
connectDB();

// Initialize Socket.IO handlers
initializeSocketHandlers(io);

// Middleware
app.use(cors({
  origin: ['http://localhost:3001', 'http://localhost:3000'],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP request logging
if (NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Health check route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Women Safety Platform API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

app.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/sos', sosRoutes);
app.use('/api/admin', adminRoutes);

// 404 Handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// Global Error Handler (must be last)
app.use(errorMiddleware);

// Start server
server.listen(PORT, () => {
  Logger.success(`Server running in ${NODE_ENV} mode on port ${PORT}`);
  Logger.info(`HTTP: http://localhost:${PORT}`);
  Logger.info(`Socket.IO ready for connections`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  Logger.error(`Unhandled Rejection: ${err.message}`);
  // Close server & exit process
  server.close(() => {
    process.exit(1);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  Logger.error(`Uncaught Exception: ${err.message}`);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  Logger.warn('SIGTERM received. Closing server gracefully...');
  server.close(() => {
    Logger.success('Server closed');
    process.exit(0);
  });
});

module.exports = { app, server, io };
