const express = require('express');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const router = express.Router();
const { register, login } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);

// Protected route - only logged-in users can access
router.get('/profile', protect, (req, res) => {
  res.json({ message: 'User profile', user: req.user });
});

// Admin-only route
router.get('/admin/dashboard', protect, adminOnly, (req, res) => {
  res.json({ message: 'Welcome to admin dashboard' });
});

module.exports = router;
