const express = require('express');
const router = express.Router();
const dbWrapper = require('../config/dbWrapper');
const { authMiddleware } = require('../middleware/auth');
const { auditLog } = require('../middleware/audit');

// 1. Create or Open Chat Room
router.post('/room', authMiddleware, async (req, res) => {
  const { renterId, bookingId } = req.body;
  if (!renterId) {
    return res.status(400).json({ message: 'Renter ID is required.' });
  }

  try {
    // Check if room already exists
    const list = await dbWrapper.find('Chat');
    let room = list.find(c => 
      c.participants.includes(req.user._id.toString()) && 
      c.participants.includes(renterId.toString())
    );

    if (!room) {
      room = await dbWrapper.create('Chat', {
        bookingId: bookingId || null,
        participants: [req.user._id.toString(), renterId.toString()],
        messages: [],
        lastMessageAt: new Date()
      });
    }

    res.status(200).json(room);
  } catch (error) {
    res.status(500).json({ message: 'Error opening chat room.', error: error.message });
  }
});

// 2. Load Messages for a Room
router.get('/room/:roomId', authMiddleware, async (req, res) => {
  try {
    const room = await dbWrapper.findById('Chat', req.params.roomId);
    if (!room) {
      return res.status(404).json({ message: 'Chat room not found.' });
    }

    if (!room.participants.includes(req.user._id.toString())) {
      return res.status(403).json({ message: 'Unauthorized access to chat room.' });
    }

    // Mask Phone numbers in messages dynamically if no active booking exists!
    let activeBooking = false;
    if (room.bookingId) {
      const booking = await dbWrapper.findById('Booking', room.bookingId);
      if (booking && ['Active', 'Paid'].includes(booking.status)) {
        activeBooking = true;
      }
    }

    const maskedMessages = room.messages.map(msg => {
      let text = msg.messageText;
      
      // If no active booking, mask phone numbers/emails for trust safety!
      if (!activeBooking) {
        // Simple regex to mask numbers and email handles
        text = text.replace(/\b\d{10}\b/g, '[Phone Masked - Pay via Escrow First]');
        text = text.replace(/\b[\w\.-]+@[\w\.-]+\.\w{2,4}\b/gi, '[Email Masked - Use Safe Chat]');
      }

      return {
        ...msg,
        messageText: text
      };
    });

    // Load participants profiles
    const users = await dbWrapper.find('User');
    const sender = users.find(u => u._id.toString() === req.user._id.toString());
    const recipientId = room.participants.find(id => id.toString() !== req.user._id.toString());
    const recipient = users.find(u => u._id.toString() === recipientId.toString());

    res.status(200).json({
      _id: room._id,
      bookingId: room.bookingId,
      messages: maskedMessages,
      recipient: recipient ? {
        _id: recipient._id,
        fullName: recipient.fullName,
        profilePhoto: recipient.profilePhoto,
        isVerified: recipient.isVerified,
        trustScore: recipient.trustScore
      } : null
    });
  } catch (error) {
    res.status(500).json({ message: 'Error loading messages.', error: error.message });
  }
});

// 3. Send Message with AI Moderation Scam Filter
router.post('/room/:roomId/message', authMiddleware, async (req, res) => {
  const { messageText } = req.body;
  if (!messageText) {
    return res.status(400).json({ message: 'Message text cannot be empty.' });
  }

  try {
    const room = await dbWrapper.findById('Chat', req.params.roomId);
    if (!room) {
      return res.status(404).json({ message: 'Chat room not found.' });
    }

    // AI SCAM WORD DETECTION
    const scamKeywords = ['pay cash', 'offline pay', 'outside app', 'deal direct', 'advance pay', 'advance payment', 'transfer directly', 'gpay me', 'phonepe'];
    let flaggedByModerator = false;
    let moderationReason = '';

    const lowerText = messageText.toLowerCase();
    for (let word of scamKeywords) {
      if (lowerText.includes(word)) {
        flaggedByModerator = true;
        moderationReason = `Offline transaction keyword detected: "${word}"`;
        break;
      }
    }

    const newMessage = {
      senderId: req.user._id,
      messageText,
      flaggedByModerator,
      moderationReason,
      createdAt: new Date()
    };

    const updatedMessages = [...room.messages, newMessage];
    
    await dbWrapper.findByIdAndUpdate('Chat', req.params.roomId, {
      messages: updatedMessages,
      lastMessageAt: new Date()
    });

    // If flagged, decrease trust score slightly for compliance and log warning
    if (flaggedByModerator) {
      await dbWrapper.findByIdAndUpdate('User', req.user._id, {
        trustScore: Math.max(300, req.user.trustScore - 20) // Scam keyword deduction
      });
      await auditLog(
        req.user._id,
        'SafeChatFlagged',
        `Scam keyword blocked in room ${req.params.roomId}. Reason: ${moderationReason}. Text: "${messageText}"`,
        req.ip,
        'Warning'
      );
    }

    res.status(201).json({
      message: newMessage,
      flagged: flaggedByModerator,
      warning: flaggedByModerator 
        ? 'DANGER: Safety Warning! Offline transactions are strictly prohibited. The platform escrow will not protect you if payments are processed outside the app. This incident has been logged.'
        : null
    });

  } catch (error) {
    res.status(500).json({ message: 'Message transmission failed.', error: error.message });
  }
});

module.exports = router;
