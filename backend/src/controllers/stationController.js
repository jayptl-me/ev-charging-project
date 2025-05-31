const ChargingStation = require('../models/ChargingStation');
const { validationResult } = require('express-validator');

// @desc    Get all charging stations
// @route   GET /api/stations
// @access  Private
const getStations = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      connectorType,
      minPower,
      maxPower,
      lat,
      lng,
      radius,
      search
    } = req.query;

    const query = { isActive: true };

    // Filter by status
    if (status) {
      query.status = status;
    }

    // Filter by connector type
    if (connectorType) {
      query.connectorType = connectorType;
    }

    // Filter by power output range
    if (minPower || maxPower) {
      query.powerOutput = {};
      if (minPower) query.powerOutput.$gte = Number(minPower);
      if (maxPower) query.powerOutput.$lte = Number(maxPower);
    }

    // Geospatial query for nearby stations
    let isGeospatialQuery = false;
    if (lat && lng && radius) {
      isGeospatialQuery = true;
      query.location = {
        $geoWithin: {
          $centerSphere: [
            [Number(lng), Number(lat)], 
            Number(radius) / 6378.1 // Convert km to radians
          ]
        }
      };
    }

    // Text search
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { 'location.address': { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      populate: { path: 'createdBy', select: 'name email' },
      sort: { createdAt: -1 }
    };

    let stations;
    
    // If it's a geospatial query, use aggregation for better performance and sorting by distance
    if (isGeospatialQuery) {
      const aggregationPipeline = [
        {
          $geoNear: {
            near: {
              type: 'Point',
              coordinates: [Number(lng), Number(lat)]
            },
            distanceField: 'distance',
            maxDistance: Number(radius) * 1000, // Convert km to meters
            spherical: true,
            query: { ...query, location: undefined } // Remove location from query as geoNear handles it
          }
        },
        { $match: query },
        { $sort: { distance: 1 } },
        { $skip: (page - 1) * limit },
        { $limit: limit * 1 },
        {
          $lookup: {
            from: 'users',
            localField: 'createdBy',
            foreignField: '_id',
            as: 'createdBy',
            pipeline: [{ $project: { name: 1, email: 1 } }]
          }
        },
        {
          $unwind: {
            path: '$createdBy',
            preserveNullAndEmptyArrays: true
          }
        }
      ];
      
      stations = await ChargingStation.aggregate(aggregationPipeline);
    } else {
      stations = await ChargingStation.find(query)
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 })
        .limit(limit * 1)
        .skip((page - 1) * limit);
    }

    const total = await ChargingStation.countDocuments(query);

    res.json({
      stations,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalStations: total
    });
  } catch (error) {
    console.error('Get stations error:', error);
    res.status(500).json({ message: 'Server error while fetching stations' });
  }
};

// @desc    Get single charging station
// @route   GET /api/stations/:id
// @access  Private
const getStation = async (req, res) => {
  try {
    const station = await ChargingStation.findById(req.params.id)
      .populate('createdBy', 'name email');

    if (!station) {
      return res.status(404).json({ message: 'Charging station not found' });
    }

    res.json(station);
  } catch (error) {
    console.error('Get station error:', error);
    res.status(500).json({ message: 'Server error while fetching station' });
  }
};

// @desc    Create charging station
// @route   POST /api/stations
// @access  Private
const createStation = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const {
      name,
      location,
      status,
      powerOutput,
      connectorType,
      price,
      description,
      amenities,
      operatingHours
    } = req.body;

    const station = new ChargingStation({
      name,
      location: {
        type: 'Point',
        coordinates: [location.coordinates[0], location.coordinates[1]],
        address: location.address
      },
      status,
      powerOutput,
      connectorType,
      price,
      description,
      amenities,
      operatingHours,
      createdBy: req.user._id
    });

    await station.save();
    await station.populate('createdBy', 'name email');

    res.status(201).json({
      message: 'Charging station created successfully',
      station
    });
  } catch (error) {
    console.error('Create station error:', error);
    res.status(500).json({ message: 'Server error while creating station' });
  }
};

// @desc    Update charging station
// @route   PUT /api/stations/:id
// @access  Private
const updateStation = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const station = await ChargingStation.findById(req.params.id);

    if (!station) {
      return res.status(404).json({ message: 'Charging station not found' });
    }

    // Check if user owns the station or is admin
    if (station.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this station' });
    }

    const {
      name,
      location,
      status,
      powerOutput,
      connectorType,
      price,
      description,
      amenities,
      operatingHours
    } = req.body;

    // Update fields
    if (name) station.name = name;
    if (location) {
      station.location = {
        type: 'Point',
        coordinates: [location.coordinates[0], location.coordinates[1]],
        address: location.address
      };
    }
    if (status) station.status = status;
    if (powerOutput) station.powerOutput = powerOutput;
    if (connectorType) station.connectorType = connectorType;
    if (price !== undefined) station.price = price;
    if (description !== undefined) station.description = description;
    if (amenities) station.amenities = amenities;
    if (operatingHours) station.operatingHours = operatingHours;

    await station.save();
    await station.populate('createdBy', 'name email');

    res.json({
      message: 'Charging station updated successfully',
      station
    });
  } catch (error) {
    console.error('Update station error:', error);
    res.status(500).json({ message: 'Server error while updating station' });
  }
};

// @desc    Delete charging station
// @route   DELETE /api/stations/:id
// @access  Private
const deleteStation = async (req, res) => {
  try {
    const station = await ChargingStation.findById(req.params.id);

    if (!station) {
      return res.status(404).json({ message: 'Charging station not found' });
    }

    // Check if user owns the station or is admin
    if (station.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this station' });
    }

    // Soft delete by setting isActive to false
    station.isActive = false;
    await station.save();

    res.json({ message: 'Charging station deleted successfully' });
  } catch (error) {
    console.error('Delete station error:', error);
    res.status(500).json({ message: 'Server error while deleting station' });
  }
};

module.exports = {
  getStations,
  getStation,
  createStation,
  updateStation,
  deleteStation
};
