const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const apiKeyAuth = require('../middleware/apiKeyAuth');

router.post('/collect', apiKeyAuth, analyticsController.collect);
router.get('/event-summary', analyticsController.eventSummary);
router.get('/user-stats', analyticsController.userStats);

module.exports = router;
