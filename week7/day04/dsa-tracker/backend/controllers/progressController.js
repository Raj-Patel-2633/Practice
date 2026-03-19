const Progress = require('../models/Progress');
const User = require('../models/User');

// @desc    Update problem progress (mark as solved/add notes)
// @route   POST /api/progress/update
// @access  Private
exports.updateProgress = async (req, res) => {
  try {
    const { problemId, solved, notes } = req.body;
    const userId = req.user._id;

    // Find or create progress record
    let progress = await Progress.findOne({ userId, problemId });

    if (progress) {
      progress.solved = solved !== undefined ? solved : progress.solved;
      progress.notes = notes !== undefined ? notes : progress.notes;
      await progress.save();
    } else {
      progress = await Progress.create({
        userId,
        problemId,
        solved,
        notes,
      });
    }

    // Update the User's solvedProblems array for quick access
    if (progress.solved) {
      await User.findByIdAndUpdate(userId, {
        $addToSet: { solvedProblems: problemId }
      });
    } else {
      await User.findByIdAndUpdate(userId, {
        $pull: { solvedProblems: problemId }
      });
    }

    res.status(200).json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's progress
// @route   GET /api/progress/:userId
// @access  Private
exports.getUserProgress = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Ensure users can only view their own progress (unless admin)
    if (userId !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to view this progress' });
    }

    const progress = await Progress.find({ userId }).populate('problemId');
    res.status(200).json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
