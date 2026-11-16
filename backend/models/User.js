const mongoose = require('mongoose');

const EmergencyContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  relation: { type: String, required: true }
});

const UserSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  roles: [{ type: String, enum: ['Customer', 'Renter'], default: ['Customer'] }],
  profilePhoto: { type: String, default: '' },
  isVerified: { type: Boolean, default: false },
  kycStatus: { type: String, enum: ['NotSubmitted', 'Pending', 'Approved', 'Rejected'], default: 'NotSubmitted' },
  trustScore: { type: Number, default: 650, min: 300, max: 1000 },
  walletBalance: { type: Number, default: 0 },
  escrowBalance: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  emergencyContacts: [EmergencyContactSchema],
  deviceFingerprints: [{ type: String }],
  deviceBanned: { type: Boolean, default: false },
  lastActive: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
