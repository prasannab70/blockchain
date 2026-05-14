const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  zone: {
    type: String,
    required: true,
    trim: true,
  },
  coordinatorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  members: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

teamSchema.index({ zone: 1, coordinatorId: 1 }, { unique: true });

module.exports = mongoose.model('Team', teamSchema);
