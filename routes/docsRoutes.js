const express = require('express');
const router = express.Router();
const { getApiDocs, getHealthStatus } = require('../controllers/docsController');

// @route   GET /api/docs
// @desc    Get complete API documentation
// @access  Public
router.get('/docs', getApiDocs);

// @route   GET /api/health
// @desc    Get API health status
// @access  Public
router.get('/health', getHealthStatus);

module.exports = router;
