const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  type: { type: String, enum: ['RentalPayment', 'SecurityDeposit', 'Refund', 'Payout'], required: true },
  status: { type: String, enum: ['HeldInEscrow', 'Released', 'Refunded', 'Failed'], default: 'HeldInEscrow' },
  paymentGateway: { type: String, enum: ['Stripe', 'Razorpay', 'Wallet'], default: 'Stripe' },
  transactionId: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Payment', PaymentSchema);
