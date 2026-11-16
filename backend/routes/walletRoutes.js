// backend/routes/walletRoutes.js

const express = require('express');
const router = express.Router();
const dbWrapper = require('../config/dbWrapper');
const { authMiddleware } = require('../middleware/auth');
const { auditLog } = require('../middleware/audit');

/**
 * POST /withdraw
 * Allows a user to withdraw funds from their available balance.
 * Request body: { amount: Number, description?: String }
 */
router.post('/withdraw', authMiddleware, async (req, res) => {
  const { amount, description } = req.body;
  if (!amount || amount <= 0) {
    return res.status(400).json({ message: 'Invalid withdrawal amount.' });
  }
  try {
    // Load wallet
    const wallet = await dbWrapper.findOne('Wallet', { userId: req.user._id });
    if (!wallet) {
      return res.status(404).json({ message: 'Wallet not found.' });
    }
    if (wallet.availableBalance < amount) {
      return res.status(400).json({ message: 'Insufficient balance for withdrawal.' });
    }
    // Update balances
    const newBalance = wallet.availableBalance - amount;
    await dbWrapper.findByIdAndUpdate('Wallet', wallet._id, {
      availableBalance: newBalance,
      $push: {
        transactions: {
          amount: -Math.abs(amount),
          type: 'Withdrawal',
          description: description || 'User withdrawal',
          referenceId: null,
          createdAt: new Date()
        }
      }
    });
    // Audit log
    await auditLog(req.user._id, 'Withdrawal', `User withdrew ₹${amount}. New balance: ₹${newBalance}.`, req.ip);
    return res.status(200).json({
      message: 'Withdrawal successful.',
      availableBalance: newBalance
    });
  } catch (error) {
    return res.status(500).json({ message: 'Withdrawal failed.', error: error.message });
  }
});

module.exports = router;
