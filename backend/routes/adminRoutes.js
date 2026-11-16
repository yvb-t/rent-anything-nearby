const express = require('express');
const router = express.Router();
const dbWrapper = require('../config/dbWrapper');
const { authMiddleware, adminRoleMiddleware } = require('../middleware/auth');
const { auditLog } = require('../middleware/audit');

// Enforce admin validation across all routes
router.use(authMiddleware);
router.use(adminRoleMiddleware);

// 1. Get Pending KYC Queue
router.get('/kyc-queue', async (req, res) => {
  try {
    const list = await dbWrapper.find('KYCDocument', { verificationStatus: 'Pending' });
    const users = await dbWrapper.find('User');

    const queue = list.map(doc => {
      const u = users.find(user => user._id.toString() === doc.userId.toString());
      return {
        ...doc,
        userName: u ? u.fullName : 'Unknown User',
        userEmail: u ? u.email : ''
      };
    });

    res.status(200).json(queue);
  } catch (error) {
    res.status(500).json({ message: 'Error loading KYC queue.', error: error.message });
  }
});

// 2. Approve/Reject KYC
router.post('/kyc-action', async (req, res) => {
  const { kycId, action, rejectionReason } = req.body; // action: 'Approve' or 'Reject'

  try {
    const doc = await dbWrapper.findById('KYCDocument', kycId);
    if (!doc) {
      return res.status(404).json({ message: 'KYC Document not found.' });
    }

    const status = action === 'Approve' ? 'Approved' : 'Rejected';
    await dbWrapper.findByIdAndUpdate('KYCDocument', kycId, {
      verificationStatus: status,
      rejectionReason: status === 'Rejected' ? rejectionReason : '',
      verifiedAt: new Date()
    });

    // Update User
    const isApproved = status === 'Approved';
    const user = await dbWrapper.findById('User', doc.userId);
    const trustScoreAdjustment = isApproved ? 150 : -50;
    
    await dbWrapper.findByIdAndUpdate('User', doc.userId, {
      isVerified: isApproved,
      kycStatus: status,
      trustScore: Math.min(1000, Math.max(300, user.trustScore + trustScoreAdjustment))
    });

    await auditLog(
      req.user._id,
      isApproved ? 'KYCApprovedAdmin' : 'KYCRejectedAdmin',
      `KYC Document ID ${kycId} for User ${user.fullName} has been ${status} by admin.`,
      req.ip
    );

    res.status(200).json({ message: `KYC document has been successfully ${status}. User profile notified.` });

  } catch (error) {
    res.status(500).json({ message: 'KYC Action failed.', error: error.message });
  }
});

// 3. Get Active Dispute cases
router.get('/disputes', async (req, res) => {
  try {
    const list = await dbWrapper.find('Dispute');
    const bookings = await dbWrapper.find('Booking');
    const products = await dbWrapper.find('Product');
    const users = await dbWrapper.find('User');

    const disputes = list.map(disp => {
      const book = bookings.find(b => b._id.toString() === disp.bookingId.toString());
      const prod = book ? products.find(p => p._id.toString() === book.productId.toString()) : null;
      const reporter = users.find(u => u._id.toString() === disp.reporterId.toString());
      const defender = users.find(u => u._id.toString() === disp.reportedUserId.toString());

      return {
        ...disp,
        productTitle: prod ? prod.title : 'Item Title',
        reporterName: reporter ? reporter.fullName : 'Renter',
        defenderName: defender ? defender.fullName : 'Customer',
        depositHeld: book ? book.depositHeld : 0,
        totalCost: book ? book.totalCost : 0
      };
    });

    res.status(200).json(disputes);
  } catch (error) {
    res.status(500).json({ message: 'Error loading disputes.', error: error.message });
  }
});

// 4. Resolve Active Disputes (Handles partial/full payout allocation)
router.post('/resolve-dispute', async (req, res) => {
  const { disputeId, action, deductionAmount, adminNotes } = req.body;
  // action: 'RefundCustomer' (full deposit back to customer), 'PayoutRenter' (full deposit to renter), 'SplitPayout' (partial deduction)

  try {
    const dispute = await dbWrapper.findById('Dispute', disputeId);
    if (!dispute) {
      return res.status(404).json({ message: 'Dispute record not found.' });
    }

    const booking = await dbWrapper.findById('Booking', dispute.bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Associated booking not found.' });
    }

    const totalDeposit = booking.depositHeld;
    const finalDeduction = parseFloat(deductionAmount) || 0;
    
    let refundToCustomer = 0;
    let payoutToRenter = 0;

    if (action === 'RefundCustomer') {
      refundToCustomer = totalDeposit;
      payoutToRenter = 0;
    } else if (action === 'PayoutRenter') {
      refundToCustomer = 0;
      payoutToRenter = totalDeposit;
    } else if (action === 'SplitPayout') {
      payoutToRenter = Math.min(totalDeposit, finalDeduction);
      refundToCustomer = Math.max(0, totalDeposit - payoutToRenter);
    }

    // Process Wallets payouts
    // 1. Release standard rental cost to Renter (standard escrow release)
    const renterWallet = await dbWrapper.findOne('Wallet', { userId: booking.renterId });
    if (renterWallet) {
      await dbWrapper.findByIdAndUpdate('Wallet', renterWallet._id, {
        availableBalance: renterWallet.availableBalance + booking.totalCost + payoutToRenter,
        transactions: [
          ...renterWallet.transactions,
          {
            amount: booking.totalCost + payoutToRenter,
            type: 'EscrowRelease',
            description: `Escrow dispute payout resolved by Admin. Rental Cost: ₹${booking.totalCost}, Damage Deposit payout: ₹${payoutToRenter}`,
            referenceId: booking._id
          }
        ]
      });
    }

    // 2. Refund remaining deposit back to Customer
    const customerWallet = await dbWrapper.findOne('Wallet', { userId: booking.customerId });
    if (customerWallet) {
      await dbWrapper.findByIdAndUpdate('Wallet', customerWallet._id, {
        availableBalance: customerWallet.availableBalance + refundToCustomer,
        escrowBalance: Math.max(0, customerWallet.escrowBalance - (booking.totalCost + totalDeposit)),
        transactions: [
          ...customerWallet.transactions,
          {
            amount: refundToCustomer,
            type: 'Refund',
            description: `Dispute refund release. Restored deposit: ₹${refundToCustomer}`,
            referenceId: booking._id
          }
        ]
      });
    }

    // Update Dispute & Booking states
    await dbWrapper.findByIdAndUpdate('Dispute', disputeId, {
      status: 'Resolved',
      escrowStatus: action === 'RefundCustomer' ? 'RefundedToCustomer' : (action === 'PayoutRenter' ? 'ReleasedToRenter' : 'SplitPayout'),
      adminNotes: adminNotes || 'Resolved by administrative review of continuous return state logs.',
      resolvedAt: new Date()
    });

    await dbWrapper.findByIdAndUpdate('Booking', booking.origId || booking._id, { status: 'Completed' });
    await dbWrapper.findByIdAndUpdate('Product', booking.productId, { status: 'Approved' }); // return to market

    await auditLog(
      req.user._id,
      'DisputeResolvedAdmin',
      `Dispute ${disputeId} resolved via action ${action}. Refunded customer: ₹${refundToCustomer}, Released to renter: ₹${payoutToRenter}`,
      req.ip
    );

    res.status(200).json({ message: 'Dispute case successfully resolved. Financial settlements completed.' });

  } catch (error) {
    res.status(500).json({ message: 'Dispute resolution failed.', error: error.message });
  }
});

// 5. Device Ban Suspension
router.post('/ban-user', async (req, res) => {
  const { userId, banFlag } = req.body;

  try {
    const user = await dbWrapper.findById('User', userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    await dbWrapper.findByIdAndUpdate('User', userId, { deviceBanned: banFlag });
    
    await auditLog(
      req.user._id,
      banFlag ? 'UserBannedAdmin' : 'UserUnbannedAdmin',
      `User ${user.fullName} (${user.email}) has been ${banFlag ? 'banned' : 'unbanned'} by administrative command.`,
      req.ip,
      banFlag ? 'Critical' : 'Info'
    );

    res.status(200).json({ message: `User account has been successfully ${banFlag ? 'banned' : 'unbanned'}.` });
  } catch (error) {
    res.status(500).json({ message: 'Ban action failed.', error: error.message });
  }
});

// 6. Overall Revenue & Fraud Analytics Statistics
router.get('/stats', async (req, res) => {
  try {
    const users = await dbWrapper.find('User');
    const products = await dbWrapper.find('Product');
    const bookings = await dbWrapper.find('Booking');
    const disputes = await dbWrapper.find('Dispute');
    const logs = await dbWrapper.find('ActivityLog');
    const reports = await dbWrapper.find('FraudReport');

    // Aggregate values
    const totalUsers = users.length;
    const totalListings = products.length;
    const totalActiveBookings = bookings.filter(b => ['Active', 'Paid', 'ReturnPending'].includes(b.status)).length;
    
    // Revenue logic: platform takes 5% commission on completed transactions
    const completedBookings = bookings.filter(b => b.status === 'Completed');
    const totalTransactedVolume = completedBookings.reduce((sum, b) => sum + b.totalCost, 0);
    const platformCommissionEarnings = totalTransactedVolume * 0.05;

    // Severity warnings feeds
    const criticalLogs = logs.filter(l => l.severity === 'Critical' || l.severity === 'Warning').slice(-15).reverse();

    res.status(200).json({
      metrics: {
        totalUsers,
        totalListings,
        totalActiveBookings,
        totalTransactedVolume,
        platformCommissionEarnings,
        activeDisputesCount: disputes.filter(d => d.status === 'Open').length,
        fraudAlertsCount: reports.filter(r => r.status === 'Open').length
      },
      criticalLogs
    });

  } catch (error) {
    res.status(500).json({ message: 'Error aggregating statistics.', error: error.message });
  }
});

module.exports = router;
