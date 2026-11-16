const mongoose = require('mongoose');

const ActivityLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  action: { type: String, required: true }, // e.g. 'Login', 'KYCUpload', 'EscrowRelease', 'UserBanned'
  details: { type: String, required: true },
  ipAddress: { type: String },
  userAgent: { type: String },
  severity: { type: String, enum: ['Info', 'Warning', 'Critical'], default: 'Info' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ActivityLog', ActivityLogSchema);
