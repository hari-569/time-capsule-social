const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const friendsController = require('../controllers/friendsController');

// GET /api/friends - get list of potential friends
router.get('/', auth, friendsController.getFriends);

module.exports = router;
