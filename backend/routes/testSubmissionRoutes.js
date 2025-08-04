const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { submitTest, getAllSubmissions } = require('../controllers/testSubmissionController');

router.post('/:testId', protect, submitTest);
router.get('/', protect, adminOnly, getAllSubmissions);

module.exports = router;
