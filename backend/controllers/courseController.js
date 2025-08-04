const Course = require('../models/Course');

// Create a new course (admin only)
const createCourse = async (req, res) => {
  console.log("Incoming Body:", req.body); // 🟡 Debug log

  const { title, description, category } = req.body;

  if (!title || !description || !category) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const course = await Course.create({
      title,
      description,
      category,
      createdBy: req.user._id,
    });

    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// Get all courses
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate('createdBy', 'name email');
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete a course (admin only)
const deleteCourse = async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: 'Course deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const uploadNote = async (req, res) => {
  try {
    const courseId = req.params.id;
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    const file = req.file;

    const note = {
      filename: file.originalname,
      filetype: file.mimetype,
      path: file.path,
    };

    course.notes.push(note);
    await course.save();

    res.status(200).json({ message: 'File uploaded', file: note });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


module.exports = { createCourse, getCourses, deleteCourse, uploadNote };
