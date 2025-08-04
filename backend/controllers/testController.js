const Test = require('../models/Test');

const createTest = async (req, res) => {
  const { topicId } = req.params;
  const { questions } = req.body;

  if (!questions || !Array.isArray(questions) || questions.length === 0) {
    return res.status(400).json({ message: 'Test must contain at least one question' });
  }

  try {
    const test = await Test.create({
      topicId,
      questions
    });

    res.status(201).json(test);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getTestByTopic = async (req, res) => {
  try {
    const test = await Test.findOne({ topicId: req.params.topicId });
    res.json(test);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createTest, getTestByTopic };
