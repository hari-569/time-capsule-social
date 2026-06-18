const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const rouletteController = require('../controllers/rouletteController');

// GET /api/roulette - get a random roulette capsule
router.get('/', auth, rouletteController.getRouletteCapsule);

module.exports = router;
