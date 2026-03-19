const Problem = require('../models/Problem');

// @desc    Get all problems
// @route   GET /api/problems
// @access  Public
exports.getProblems = async (req, res) => {
  try {
    const { topicId } = req.query;
    let query = {};

    if (topicId) {
      query.topicId = topicId;
    }

    const problems = await Problem.find(query).populate('topicId', 'title');
    res.status(200).json(problems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a problem
// @route   POST /api/problems
// @access  Private/Admin
exports.createProblem = async (req, res) => {
  try {
    const { title, difficulty, link, topicId } = req.body;

    const problem = await Problem.create({
      title,
      difficulty,
      link,
      topicId,
    });

    res.status(201).json(problem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
