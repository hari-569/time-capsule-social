const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const myCapsulesController = require('../controllers/myCapsulesController');

// GET /api/my-capsules - get all capsules sent or received by the user
router.get('/', auth, myCapsulesController.getMyCapsules);

module.exports = router;
