const express = require('express');
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.post('/login', authController.login);
router.post('/register-organization', authController.registerOrganization);

// Protected routes
router.post('/logout', authMiddleware, authController.logout);

module.exports = router;
