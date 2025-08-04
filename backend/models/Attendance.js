const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  checkInTime: {
    type: Date,
    default: Date.now
  },
  checkOutTime: Date,
  notes: String, // What the student learned today
  date: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Attendance', attendanceSchema);
