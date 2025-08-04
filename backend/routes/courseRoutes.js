const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');

const {
  createCourse,
  getCourses,
  deleteCourse,
  uploadNote, // ✅ must be defined and imported
} = require('../controllers/courseController');

router.post('/', protect, adminOnly, createCourse);
router.get('/', protect, getCourses);
router.delete('/:id', protect, adminOnly, deleteCourse);

// ✅ upload route
router.post('/:id/upload', protect, adminOnly, upload.single('file'), uploadNote);

module.exports = router;
