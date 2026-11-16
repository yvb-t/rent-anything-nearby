const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  pricePerHour: { type: Number, required: true },
  pricePerDay: { type: Number, required: true },
  depositAmount: { type: Number, required: true },
  images: [{ type: String, required: true }],
  verificationVideo: { type: String, default: '' },
  verificationCode: { type: String, default: '' }, // e.g. RXP491
  serialNumber: { type: String, default: '' },
  conditionScore: { type: Number, default: 85 }, // 0 to 100
  fraudRiskScore: { type: Number, default: 10 }, // 0 to 100
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  location: {
    address: { type: String, required: true },
    coordinates: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true }
    }
  },
  availability: {
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    bookedDates: [{ type: Date }]
  },
  status: { type: String, enum: ['PendingVerification', 'Approved', 'Rented', 'Rejected', 'Suspended'], default: 'PendingVerification' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', ProductSchema);
