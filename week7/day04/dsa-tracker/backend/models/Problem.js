const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a problem title'],
    trim: true,
  },
  difficulty: {
    type: String,
    required: [true, 'Please select difficulty'],
    enum: ['Easy', 'Medium', 'Hard'],
  },
  link: {
    type: String,
    required: [true, 'Please add a problem link'],
  },
  topicId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Topic',
    required: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Problem', problemSchema);
