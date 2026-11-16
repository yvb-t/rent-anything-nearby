const mongoose = require('mongoose');

const SmartContractLogSchema = new mongoose.Schema({
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
  contractAddress: { type: String, required: true },
  transactionHash: { type: String, required: true, unique: true },
  escrowState: { type: String, enum: ['Held', 'Released', 'Refunded', 'Disputed'], required: true },
  blockNumber: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SmartContractLog', SmartContractLogSchema);
