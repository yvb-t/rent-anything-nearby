const mongoose = require('mongoose');

const WalletTransactionSchema = new mongoose.Schema({
  amount: { type: Number, required: true },
  type: { type: String, enum: ['Deposit', 'Withdrawal', 'EscrowHold', 'EscrowRelease', 'Refund'], required: true },
  description: { type: String, required: true },
  referenceId: { type: String }, // e.g. bookingId or paymentId
  createdAt: { type: Date, default: Date.now }
});

const WalletSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  availableBalance: { type: Number, default: 0 },
  escrowBalance: { type: Number, default: 0 },
  transactions: [WalletTransactionSchema]
});

module.exports = mongoose.model('Wallet', WalletSchema);
