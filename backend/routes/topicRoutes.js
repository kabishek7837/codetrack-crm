const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { createTopic, getTopicsByCourse } = require('../controllers/topicController');

// Create a topic under a course
router.post('/:courseId', protect, adminOnly, createTopic);

// Get all topics for a course
router.get('/:courseId', protect, getTopicsByCourse);

module.exports = router;
