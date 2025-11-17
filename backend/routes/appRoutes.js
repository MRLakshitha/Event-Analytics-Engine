const express = require('express');
const router = express.Router();
const { registerApp, getApps, revokeApp } = require('../controllers/appController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/register-app', authMiddleware, registerApp);
router.get('/apps', authMiddleware, getApps);
router.post('/revoke-app', authMiddleware, revokeApp);

module.exports = router;
