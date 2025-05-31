const express = require('express');
const router = express.Router();
const { updatePreferences, getPreferences } = require('../controllers/userPreferencesController');
const protect = require('../middleware/auth');

// Protect all routes in this router
router.use(protect);

// Get and update user preferences
router.get('/', getPreferences);
router.put('/', updatePreferences);

module.exports = router;
