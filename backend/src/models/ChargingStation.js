const mongoose = require('mongoose');

const chargingStationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Station name is required'],
    trim: true,
    minlength: [3, 'Station name must be at least 3 characters long'],
    maxlength: [100, 'Station name must be less than 100 characters']
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true,
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: [true, 'Location coordinates are required'],
      validate: {
        validator: function(coords) {
          return coords.length === 2 && 
                 coords[0] >= -180 && coords[0] <= 180 && // longitude
                 coords[1] >= -90 && coords[1] <= 90;     // latitude
        },
        message: 'Invalid coordinates. Longitude must be between -180 and 180, latitude between -90 and 90'
      }
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true,
      maxlength: [200, 'Address must be less than 200 characters']
    }
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Maintenance'],
    default: 'Active',
    required: true
  },
  powerOutput: {
    type: Number,
    required: [true, 'Power output is required'],
    min: [1, 'Power output must be at least 1 kW'],
    max: [500, 'Power output cannot exceed 500 kW']
  },
  connectorType: {
    type: String,
    enum: ['Type 1', 'Type 2', 'CCS', 'CHAdeMO', 'Tesla Supercharger'],
    required: [true, 'Connector type is required']
  },
  price: {
    type: Number,
    required: [true, 'Price per kWh is required'],
    min: [0, 'Price cannot be negative']
  },
  description: {
    type: String,
    maxlength: [500, 'Description must be less than 500 characters'],
    trim: true
  },
  amenities: [{
    type: String,
    enum: ['WiFi', 'Restroom', 'Restaurant', 'Shopping', 'Parking', 'Covered', '24/7']
  }],
  operatingHours: {
    monday: { open: String, close: String },
    tuesday: { open: String, close: String },
    wednesday: { open: String, close: String },
    thursday: { open: String, close: String },
    friday: { open: String, close: String },
    saturday: { open: String, close: String },
    sunday: { open: String, close: String }
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Create geospatial index for location-based queries
chargingStationSchema.index({ location: '2dsphere' });

// Index for faster queries
chargingStationSchema.index({ status: 1 });
chargingStationSchema.index({ connectorType: 1 });
chargingStationSchema.index({ powerOutput: 1 });

// Virtual for getting longitude and latitude separately
chargingStationSchema.virtual('longitude').get(function() {
  return this.location.coordinates[0];
});

chargingStationSchema.virtual('latitude').get(function() {
  return this.location.coordinates[1];
});

// Ensure virtuals are included in JSON output
chargingStationSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('ChargingStation', chargingStationSchema);
