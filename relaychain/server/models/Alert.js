const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  message: {
    type: String,
    required: [true, 'Alert message is required'],
    trim: true,
  },
  severity: {
    type: String,
    enum: ['extreme', 'high', 'medium', 'info'],
    default: 'high',
  },
  zones: {
    type: [String],
    default: ['all'],
  },
  targetRole: {
    type: String,
    default: 'all',
  },
  sentBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  readBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
});

alertSchema.index({ createdAt: -1 });
alertSchema.index({ zones: 1 });

module.exports = mongoose.model('Alert', alertSchema);
