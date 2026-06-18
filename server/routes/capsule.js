const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const capsuleController = require('../controllers/capsuleController');

// POST /api/capsule - create a new capsule
router.post('/', auth, capsuleController.createCapsule);

module.exports = router;
