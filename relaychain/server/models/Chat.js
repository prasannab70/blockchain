const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  zone: {
    type: String,
    required: true,
    trim: true,
  },
  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  senderName: {
    type: String,
    required: true,
  },
  senderRole: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
    trim: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

chatSchema.index({ zone: 1, timestamp: -1 });

module.exports = mongoose.model('Chat', chatSchema);
