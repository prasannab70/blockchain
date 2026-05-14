const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  requestId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Request',
    required: true,
  },
  action: {
    type: String,
    required: true,
    enum: ['verified', 'rejected', 'assigned', 'created', 'synced'],
  },
  performedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  txHash: {
    type: String,
    default: null,
  },
  notes: {
    type: String,
    default: '',
  },
});

auditLogSchema.index({ requestId: 1 });
auditLogSchema.index({ performedBy: 1 });
auditLogSchema.index({ timestamp: -1 });

module.exports = mongoose.model('AuditLog', auditLogSchema);
