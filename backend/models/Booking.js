const mongoose = require('mongoose');

const HandoverDetailsSchema = new mongoose.Schema({
  otp: { type: String, required: true },
  qrCode: { type: String },
  videoUrl: { type: String, default: '' },
  signedAgreement: { type: String, default: '' }, // base64 signature
  completedAt: { type: Date }
});

const BookingSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  renterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  deliveryOption: { type: String, enum: ['Pickup', 'Delivery'], default: 'Pickup' },
  totalCost: { type: Number, required: true },
  depositHeld: { type: Number, required: true },
  status: {
    type: String,
    enum: [
      'PendingAcceptance',
      'Accepted',
      'Paid',
      'HandoverPending',
      'Active',
      'ReturnPending',
      'Completed',
      'Disputed',
      'Cancelled'
    ],
    default: 'PendingAcceptance'
  },
  pickupHandover: HandoverDetailsSchema,
  returnHandover: HandoverDetailsSchema,
  disputeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Dispute' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', BookingSchema);
