const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
  latitude: {
    type: Number,
    required: true,
  },
  longitude: {
    type: Number,
    required: true,
  },
  batteryLevel: {
    type: Number,
    min: 0,
    max: 100,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const sosEventSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User reference is required'],
  },
  status: {
    type: String,
    enum: ['active', 'resolved'],
    default: 'active',
  },
  mode: {
    type: String,
    enum: ['manual', 'auto-checkin'],
    required: [true, 'SOS mode is required'],
  },
  isSilent: {
    type: Boolean,
    default: false,
  },
  policeNotified: {
    type: Boolean,
    default: false,
  },
  startTime: {
    type: Date,
    default: Date.now,
  },
  endTime: {
    type: Date,
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true,
    },
  },
  locationHistory: [locationSchema],
});

// Geospatial index for location queries
sosEventSchema.index({ location: '2dsphere' });

// Index for efficient queries
sosEventSchema.index({ status: 1, startTime: -1 });
sosEventSchema.index({ user: 1, status: 1 });

// Virtual for checking if event is active
sosEventSchema.virtual('isActive').get(function () {
  return this.status === 'active';
});

// Prevent updates if SOS is already resolved
sosEventSchema.pre('save', function (next) {
  if (this.isModified('status') && this.status === 'resolved' && !this.endTime) {
    this.endTime = new Date();
  }
  next();
});

// Method to add location update
sosEventSchema.methods.addLocationUpdate = function (latitude, longitude, batteryLevel) {
  // Update current location (GeoJSON format)
  this.location.coordinates = [longitude, latitude];
  
  // Add to history
  this.locationHistory.push({
    latitude,
    longitude,
    batteryLevel,
    timestamp: new Date(),
  });
  
  return this.save();
};

// Method to resolve SOS
sosEventSchema.methods.resolve = function() {
  if (this.status === 'resolved') {
    throw new Error('SOS event is already resolved');
  }
  
  this.status = 'resolved';
  this.endTime = new Date();
  
  return this.save();
};

// Static method to get active SOS events
sosEventSchema.statics.getActiveEvents = function () {
  return this.find({ status: 'active' })
    .populate('user', 'name email')
    .sort({ startTime: -1 });
};

// Static method to get resolved SOS events
sosEventSchema.statics.getResolvedEvents = function (limit = 50) {
  return this.find({ status: 'resolved' })
    .populate('user', 'name email')
    .sort({ endTime: -1 })
    .limit(limit);
};

const SosEvent = mongoose.model('SosEvent', sosEventSchema);

module.exports = SosEvent;
