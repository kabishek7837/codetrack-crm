const Test = require('../models/Test');
const TestSubmission = require('../models/TestSubmission');

const submitTest = async (req, res) => {
  const { testId } = req.params;
  const { answers } = req.body;

  if (!Array.isArray(answers) || answers.length === 0) {
    return res.status(400).json({ message: 'Answers are required' });
  }

  try {
    const test = await Test.findById(testId);
    if (!test) return res.status(404).json({ message: 'Test not found' });

    // Auto-grading
    let score = 0;
    test.questions.forEach((q, index) => {
      const userAnswer = answers.find(ans => ans.questionIndex === index);
      if (userAnswer && userAnswer.selectedIndex === q.correctAnswerIndex) {
        score++;
      }
    });

    const submission = await TestSubmission.create({
      testId,
      studentId: req.user._id,
      answers,
      score
    });

    res.status(201).json({ message: 'Test submitted', score, submission });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin: View all submissions
const getAllSubmissions = async (req, res) => {
  try {
    const submissions = await TestSubmission.find()
      .populate('studentId', 'name email')
      .populate('testId', 'topicId');
    res.json(submissions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { submitTest, getAllSubmissions };
