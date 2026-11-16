const mongoose = require('mongoose');

const FraudReportSchema = new mongoose.Schema({
  reporterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional (could be auto-reported by AI)
  reportedUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  reason: { type: String, required: true },
  details: { type: String, required: true },
  riskScore: { type: Number, default: 0 }, // AI-calculated
  status: { type: String, enum: ['Open', 'UnderReview', 'Resolved', 'Dismissed'], default: 'Open' },
  adminNotes: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('FraudReport', FraudReportSchema);
