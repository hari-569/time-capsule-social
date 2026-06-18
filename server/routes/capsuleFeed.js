const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const feedController = require('../controllers/capsuleFeedController');

// GET /api/feed - get capsules user can open now
router.get('/', auth, feedController.getCapsuleFeed);

module.exports = router;
