const Topic = require('../models/Topic');

const createTopic = async (req, res) => {
  const { courseId } = req.params;
  const { title, content, videoUrl } = req.body;

  if (!title || !courseId) return res.status(400).json({ message: 'Required fields missing' });

  try {
    const topic = await Topic.create({
      courseId,
      title,
      content,
      videoUrl,
    });

    res.status(201).json(topic);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getTopicsByCourse = async (req, res) => {
  try {
    const topics = await Topic.find({ courseId: req.params.courseId });
    res.json(topics);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createTopic, getTopicsByCourse };
