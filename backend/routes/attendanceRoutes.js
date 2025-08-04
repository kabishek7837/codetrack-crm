const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { checkIn, checkOut, getAllLogs } = require('../controllers/attendanceController');

router.post('/checkin', protect, checkIn);
router.post('/checkout', protect, checkOut);
router.get('/logs', protect, adminOnly, getAllLogs);

module.exports = router;
