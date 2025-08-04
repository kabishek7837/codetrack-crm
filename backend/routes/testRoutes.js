const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { createTest, getTestByTopic } = require('../controllers/testController');

// Add a test under a topic (admin)
router.post('/:topicId', protect, adminOnly, createTest);

// Get test by topic (student or admin)
router.get('/:topicId', protect, getTestByTopic);

module.exports = router;
