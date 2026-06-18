const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const notificationsController = require('../controllers/notificationsController');

// GET /api/notifications - get user notifications
router.get('/', auth, notificationsController.getNotifications);

module.exports = router;
