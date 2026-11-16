const mongoose = require('mongoose');

const RentalInsuranceSchema = new mongoose.Schema({
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
  policyNumber: { type: String, required: true, unique: true },
  coverageAmount: { type: Number, required: true },
  premiumAmount: { type: Number, required: true },
  status: { type: String, enum: ['Active', 'Claimed', 'Expired'], default: 'Active' },
  claimDetails: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('RentalInsurance', RentalInsuranceSchema);
