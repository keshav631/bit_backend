const mongoose = require('mongoose');
const User = require('../models/User');
const connectDB = require('../config/db');
const Logger = require('../utils/logger');

/**
 * Seed admin user for testing
 */
const seedAdmin = async () => {
  try {
    // Connect to database
    await connectDB();

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@test.com' });

    if (existingAdmin) {
      Logger.warn('Admin user already exists with email: admin@test.com');
      Logger.info('If you want to reset password, delete the user first');
      process.exit(0);
    }

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@test.com',
      password: 'test123', // Will be hashed by pre-save hook
      role: 'admin',
    });

    Logger.success(`Admin user created successfully!`);
    Logger.info(`Email: ${adminUser.email}`);
    Logger.info(`Password: test123`);
    Logger.info(`Role: ${adminUser.role}`);
    Logger.info(`\nYou can now login to the admin portal with these credentials`);

    process.exit(0);
  } catch (error) {
    Logger.error(`Error seeding admin: ${error.message}`);
    process.exit(1);
  }
};

// Run seed
seedAdmin();
