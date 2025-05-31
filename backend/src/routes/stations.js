const express = require('express');
const { body, query } = require('express-validator');
const { 
  getStations, 
  getStation, 
  createStation, 
  updateStation, 
  deleteStation 
} = require('../controllers/stationController');
const auth = require('../middleware/auth');

const router = express.Router();

// All routes are protected
router.use(auth);

// Validation rules
const stationValidation = [
  body('name')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Station name must be between 3 and 100 characters'),
  body('location.coordinates.0')
    .isFloat({ min: -180, max: 180 })
    .withMessage('Longitude must be between -180 and 180'),
  body('location.coordinates.1')
    .isFloat({ min: -90, max: 90 })
    .withMessage('Latitude must be between -90 and 90'),
  body('location.address')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Address must be less than 200 characters'),
  body('status')
    .isIn(['Active', 'Inactive', 'Maintenance'])
    .withMessage('Status must be Active, Inactive, or Maintenance'),
  body('powerOutput')
    .isFloat({ min: 0.1 })
    .withMessage('Power output must be a positive number'),
  body('connectorType')
    .isIn(['Type 1', 'Type 2', 'CCS', 'CHAdeMO', 'Tesla Supercharger'])
    .withMessage('Invalid connector type'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description must be less than 500 characters'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('amenities')
    .optional()
    .isArray()
    .withMessage('Amenities must be an array')
];

const updateStationValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Station name must be between 3 and 100 characters'),
  body('location.coordinates.0')
    .optional()
    .isFloat({ min: -180, max: 180 })
    .withMessage('Longitude must be between -180 and 180'),
  body('location.coordinates.1')
    .optional()
    .isFloat({ min: -90, max: 90 })
    .withMessage('Latitude must be between -90 and 90'),
  body('location.address')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Address must be less than 200 characters'),
  body('status')
    .optional()
    .isIn(['Active', 'Inactive', 'Maintenance'])
    .withMessage('Status must be Active, Inactive, or Maintenance'),
  body('powerOutput')
    .optional()
    .isFloat({ min: 0.1 })
    .withMessage('Power output must be a positive number'),
  body('connectorType')
    .optional()
    .isIn(['Type 1', 'Type 2', 'CCS', 'CHAdeMO', 'Tesla Supercharger'])
    .withMessage('Invalid connector type'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description must be less than 500 characters'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('amenities')
    .optional()
    .isArray()
    .withMessage('Amenities must be an array')
];

// @route   GET /api/stations
// @desc    Get all charging stations with optional filtering
// @access  Private
router.get('/', getStations);

// @route   GET /api/stations/:id
// @desc    Get single charging station
// @access  Private
router.get('/:id', getStation);

// @route   POST /api/stations
// @desc    Create charging station
// @access  Private
router.post('/', stationValidation, createStation);

// @route   PUT /api/stations/:id
// @desc    Update charging station
// @access  Private
router.put('/:id', updateStationValidation, updateStation);

// @route   DELETE /api/stations/:id
// @desc    Delete charging station
// @access  Private
router.delete('/:id', deleteStation);

module.exports = router;