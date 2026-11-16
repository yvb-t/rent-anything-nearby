// backend/models/TrustScore.js

const mongoose = require('mongoose');

const TrustScoreSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  score: { type: Number, default: 0 }, // 0-1000
  tier: { type: String, enum: ['Bronze', 'Silver', 'Gold', 'Platinum'], default: 'Bronze' },
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TrustScore', TrustScoreSchema);
