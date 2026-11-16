const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  messageText: { type: String, required: true }, // Encrypted at REST usually
  flaggedByModerator: { type: Boolean, default: false },
  moderationReason: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

const ChatSchema = new mongoose.Schema({
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
  messages: [MessageSchema],
  lastMessageAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Chat', ChatSchema);
