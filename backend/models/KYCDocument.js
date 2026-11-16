const mongoose = require('mongoose');

const KYCDocumentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  documentType: { type: String, enum: ['Aadhaar Card', 'PAN Card', 'Driving License', 'Passport', 'Voter ID'], required: true },
  frontImage: { type: String, required: true },
  backImage: { type: String, required: true },
  selfieImage: { type: String, required: true },
  verificationStatus: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  faceMatchScore: { type: Number, default: 0 }, // 0 to 100
  documentNumber: { type: String, required: true }, // Encrypted at REST usually
  expiryDate: { type: Date },
  rejectionReason: { type: String },
  submittedAt: { type: Date, default: Date.now },
  verifiedAt: { type: Date }
});

module.exports = mongoose.model('KYCDocument', KYCDocumentSchema);
