const env = require('../config/env');

// Simple logger utility
class Logger {
  static info(message, ...args) {
    console.log(`ℹ️  [INFO] ${new Date().toISOString()} - ${message}`, ...args);
  }

  static error(message, ...args) {
    console.error(`❌ [ERROR] ${new Date().toISOString()} - ${message}`, ...args);
  }

  static warn(message, ...args) {
    console.warn(`⚠️  [WARN] ${new Date().toISOString()} - ${message}`, ...args);
  }

  static success(message, ...args) {
    console.log(`✅ [SUCCESS] ${new Date().toISOString()} - ${message}`, ...args);
  }

  static socket(event, message, ...args) {
    if (env.NODE_ENV === 'development') {
      console.log(`🔌 [SOCKET] ${event} - ${message}`, ...args);
    }
  }

  static http(method, path, status) {
    const statusColor = status >= 500 ? '🔴' : status >= 400 ? '🟡' : '🟢';
    console.log(`${statusColor} [HTTP] ${method} ${path} - ${status}`);
  }
}

module.exports = Logger;
