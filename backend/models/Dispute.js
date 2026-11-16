const mongoose = require('mongoose');

const DisputeSchema = new mongoose.Schema({
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
  reporterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  reportedUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  reason: { type: String, required: true }, // e.g. 'Item Damaged', 'Item Not Returned', 'Accessories Missing'
  description: { type: String, required: true },
  evidenceImages: [{ type: String }],
  escrowStatus: { type: String, enum: ['Locked', 'ReleasedToRenter', 'RefundedToCustomer', 'SplitPayout'], default: 'Locked' },
  status: { type: String, enum: ['Open', 'UnderInvestigation', 'Resolved'], default: 'Open' },
  adminNotes: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
  resolvedAt: { type: Date }
});

module.exports = mongoose.model('Dispute', DisputeSchema);
