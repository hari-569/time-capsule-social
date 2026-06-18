const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const miniChallengesController = require('../controllers/miniChallengesController');

// GET /api/mini-challenges - get list of mini-challenges
router.get('/', auth, miniChallengesController.getMiniChallenges);

module.exports = router;
