const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
 title: {
  type: String,
  required: [true, 'Course title is required'],
  trim: true,
  validate: {
    validator: function (value) {
      return value && value.trim().length > 0;
    },
    message: 'Course title cannot be empty'
  }
},
description: {
  type: String,
  required: [true, 'Description is required'],
  validate: {
    validator: function (value) {
      return value && value.trim().length > 0;
    },
    message: 'Description cannot be empty'
  }
},
category: {
  type: String,
  required: [true, 'Category is required'],
  validate: {
    validator: function (value) {
      return value && value.trim().length > 0;
    },
    message: 'Category cannot be empty'
  }
},
notes: [
  {
    filename: String,
    filetype: String,
    path: String,
    uploadedAt: { type: Date, default: Date.now },
  }
],

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Course', courseSchema);
