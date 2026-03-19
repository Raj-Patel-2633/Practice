const express = require('express');
const router = express.Router();
const { getTopics, createTopic } = require('../controllers/topicController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(getTopics)
  .post(protect, createTopic); // Protect creation

module.exports = router;
