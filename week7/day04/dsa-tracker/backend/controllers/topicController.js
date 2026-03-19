const Topic = require('../models/Topic');

// @desc    Get all topics
// @route   GET /api/topics
// @access  Public
exports.getTopics = async (req, res) => {
  try {
    const topics = await Topic.find();
    res.status(200).json(topics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a topic
// @route   POST /api/topics
// @access  Private/Admin (Simple private for now)
exports.createTopic = async (req, res) => {
  try {
    const { title, description } = req.body;

    const topicExists = await Topic.findOne({ title });

    if (topicExists) {
      return res.status(400).json({ message: 'Topic already exists' });
    }

    const topic = await Topic.create({
      title,
      description,
    });

    res.status(201).json(topic);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
