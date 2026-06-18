const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const dashboardController = require('../controllers/dashboardController');

// GET /api/dashboard - get dashboard welcome and options
router.get('/', auth, dashboardController.getDashboard);

module.exports = router;
