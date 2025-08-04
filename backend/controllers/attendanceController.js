const Attendance = require('../models/Attendance');
const moment = require('moment');

// 📌 Student Check-in
const checkIn = async (req, res) => {
  const today = moment().format('YYYY-MM-DD');

  const alreadyCheckedIn = await Attendance.findOne({
    studentId: req.user._id,
    date: today
  });

  if (alreadyCheckedIn) {
    return res.status(400).json({ message: 'Already checked in for today' });
  }

  try {
    const attendance = await Attendance.create({
      studentId: req.user._id,
      date: today
    });

    res.status(201).json({ message: 'Check-in successful', attendance });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 Student Check-out
const checkOut = async (req, res) => {
  const today = moment().format('YYYY-MM-DD');

  try {
    const attendance = await Attendance.findOne({
      studentId: req.user._id,
      date: today
    });

    if (!attendance) return res.status(404).json({ message: 'No check-in found' });

    attendance.checkOutTime = new Date();
    attendance.notes = req.body.notes || '';
    await attendance.save();

    res.status(200).json({ message: 'Check-out successful', attendance });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 Admin: Get all student logs
const getAllLogs = async (req, res) => {
  try {
    const logs = await Attendance.find().populate('studentId', 'name email');
    res.status(200).json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { checkIn, checkOut, getAllLogs };
