const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['food', 'medical', 'shelter', 'missing_person', 'supply'],
    required: [true, 'Request type is required'],
  },
  details: {
    type: mongoose.Schema.Types.Mixed,
    required: [true, 'Request details are required'],
  },
  gpsLat: {
    type: Number,
    required: [true, 'GPS latitude is required'],
    min: -90,
    max: 90,
  },
  gpsLng: {
    type: Number,
    required: [true, 'GPS longitude is required'],
    min: -180,
    max: 180,
  },
  submittedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending',
  },
  blockchainHash: {
    type: String,
    default: null,
  },
  txHash: {
    type: String,
    default: null,
  },
  syncedAt: {
    type: Date,
    default: null,
  },
  urgency: {
    type: String,
    enum: ['critical', 'high', 'medium', 'low'],
    default: 'medium',
  },
  zone: {
    type: String,
    required: [true, 'Zone is required'],
    trim: true,
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  assignedAt: {
    type: Date,
    default: null,
  },
  offlineId: {
    type: String,
    default: null,
  },
});

requestSchema.index({ zone: 1, status: 1 });
requestSchema.index({ submittedBy: 1, timestamp: 1 });
requestSchema.index({ type: 1 });

module.exports = mongoose.model('Request', requestSchema);
