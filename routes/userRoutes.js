const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile } = require('../controllers/userController');
const { validateRegister, validateLogin } = require('../middleware/validation');
const auth = require('../middleware/auth');

// @route   POST /api/register
// @desc    Register a new user
// @access  Public
router.post('/register', validateRegister, registerUser);

// @route   POST /api/login
// @desc    Login user
// @access  Public
router.post('/login', validateLogin, loginUser);

// @route   GET /api/profile
// @desc    Get current user profile
// @access  Private
router.get('/profile', auth, getUserProfile);

module.exports = router;
