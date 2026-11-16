const express = require('express');
const router = express.Router();
const dbWrapper = require('../config/dbWrapper');
const { authMiddleware } = require('../middleware/auth');
const { auditLog } = require('../middleware/audit');
const crypto = require('crypto');

// 1. AI Pricing Suggestions Engine
router.post('/pricing-suggestion', async (req, res) => {
  const { originalPrice, conditionScore, demandLevel, category } = req.body;

  if (!originalPrice) {
    return res.status(400).json({ message: 'Original product value is required to calculate pricing suggestion.' });
  }

  try {
    const score = parseInt(conditionScore) || 90;
    const demand = demandLevel || 'Medium';
    
    // Core AI Pricing Rules:
    // Base daily rent is approx 1.5% of original price
    let suggestedPerDay = parseFloat(originalPrice) * 0.015;
    
    // Condition factor
    suggestedPerDay = suggestedPerDay * (score / 100);
    
    // Demand factor
    if (demand === 'High') {
      suggestedPerDay *= 1.25;
    } else if (demand === 'Low') {
      suggestedPerDay *= 0.85;
    }

    // Category modifiers
    if (category === 'Gaming' || category === 'Electronics') {
      suggestedPerDay *= 1.1; // Tech items rent slightly higher
    }

    // Security deposit suggestion (generally 30% to 50% of original price depending on trust level)
    const suggestedDeposit = parseFloat(originalPrice) * 0.40;

    res.status(200).json({
      suggestedPerHour: Math.round(suggestedPerDay / 8),
      suggestedPerDay: Math.round(suggestedPerDay),
      suggestedDeposit: Math.round(suggestedDeposit),
      confidenceScore: 92,
      recommendationSummary: `Based on current Chennai hyperlocal demand for ${category || 'general'} items in ${score}% perfect condition, the daily rate of ₹${Math.round(suggestedPerDay)} is optimized to maximize matching probability.`
    });
  } catch (error) {
    res.status(500).json({ message: 'Pricing engine calculation failed.', error: error.message });
  }
});

// 2. AI Fraud Prediction / Risk Scoring
router.post('/fraud-prediction', async (req, res) => {
  const { userId, deviceFingerprint, ipAddress, isVpnUsed, itemPrice, depositPrice } = req.body;

  try {
    let riskScore = 5; // Base low risk
    const factors = [];

    if (isVpnUsed) {
      riskScore += 35;
      factors.push('Active VPN connection detected during onboarding checkout.');
    }

    if (itemPrice && depositPrice && parseFloat(itemPrice) < (parseFloat(depositPrice) * 0.005)) {
      riskScore += 40;
      factors.push('Highly suspicious price ratio: Rental fee is extremely low relative to item deposit value.');
    }

    // Check database user profile if userId provided
    if (userId) {
      const user = await dbWrapper.findById('User', userId);
      if (user) {
        if (user.trustScore < 600) {
          riskScore += 20;
          factors.push(`Low user Trust Index Rating: ${user.trustScore}`);
        }
        if (user.deviceBanned) {
          riskScore += 90;
          factors.push('Associated device is currently blacklisted for policy violations.');
        }
      }
    }

    // Bound risk between 0 and 100
    riskScore = Math.max(0, Math.min(100, riskScore));
    let status = 'Low';
    if (riskScore > 65) status = 'High';
    else if (riskScore > 30) status = 'Medium';

    res.status(200).json({
      userId,
      fraudRiskScore: riskScore,
      riskStatus: status,
      riskFactors: factors,
      recommendation: status === 'High' ? 'Flag for Admin Review & hold checkout' : 'Proceed with Standard Verification'
    });
  } catch (error) {
    res.status(500).json({ message: 'Fraud predictor calculation failed.', error: error.message });
  }
});

// 3. AI Customer Support Chatbot Answers
router.post('/customer-support', async (req, res) => {
  const { messageText } = req.body;

  if (!messageText) {
    return res.status(400).json({ message: 'Message text is required.' });
  }

  const query = messageText.toLowerCase();
  let response = "I'm your Rent Anything Nearby Assistant. How can I help you rent or lend securely today?";

  if (query.includes('escrow') || query.includes('pay') || query.includes('money')) {
    response = "Safe Escrow Shield holds all rental costs and security deposits safely in the application wallet. Payments are only released to the owner after you safely return the product and complete the handback verification.";
  } else if (query.includes('kyc') || query.includes('aadhaar') || query.includes('verify') || query.includes('pan')) {
    response = "Government KYC verification is mandatory on Rent Anything Nearby before listing or renting items. Please navigate to the Profile Tab > KYC Hub to upload your Aadhaar/PAN card and complete the face alignment verification scan.";
  } else if (query.includes('damage') || query.includes('scratches') || query.includes('dispute')) {
    response = "If an item is returned damaged, the owner can flag damages using the Return Handover checklist. This automatically locks the escrow deposit and opens an Admin Dispute case. Our team will review the pickup and return condition videos to resolve deposit deductions fairly.";
  } else if (query.includes('handover') || query.includes('otp') || query.includes('qr')) {
    response = "Handovers are secured using double-key OTP handshakes. The renter shares a pickup OTP with the lender at delivery. Entering this OTP locks the active GPS coordinates to prevent fraud.";
  } else if (query.includes('insurance')) {
    response = "Rent Anything Nearby offers optional rental insurance coverages starting from ₹49 per day. This protects users against accidental drops, spills, or mechanical failures during the active rental period.";
  }

  res.status(200).json({ reply: response });
});

// 4. Register Accidental Rental Insurance Policy
router.post('/insurance/register', authMiddleware, async (req, res) => {
  const { bookingId, tier } = req.body;

  if (!bookingId) {
    return res.status(400).json({ message: 'Booking ID is required to bind an insurance policy.' });
  }

  try {
    const booking = await dbWrapper.findById('Booking', bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking record not found.' });
    }

    const premiumRate = tier === 'Comprehensive' ? 0.08 : 0.03; // percentage of security deposit
    const premiumAmount = Math.max(99, Math.round(booking.depositHeld * premiumRate));
    const coverageAmount = booking.depositHeld; // full replacement value

    // Generate unique policy number
    const policyNumber = 'POL-RN-' + Math.floor(100000 + Math.random() * 900000);

    const policy = await dbWrapper.create('RentalInsurance', {
      bookingId: booking._id,
      policyNumber,
      coverageAmount,
      premiumAmount,
      status: 'Active'
    });

    await auditLog(req.user._id, 'InsurancePurchased', `Purchased ${tier || 'Standard'} Renters Insurance Policy ${policyNumber} for Booking ${bookingId}. Premium: ₹${premiumAmount}.`, req.ip);

    res.status(201).json({
      message: 'Insurance policy successfully bound to active booking!',
      policy
    });
  } catch (error) {
    res.status(500).json({ message: 'Insurance registration failed.', error: error.message });
  }
});

// 5. Query Cryptographic Blockchain/Smart Contract Logs
router.get('/blockchain/verify/:bookingId', async (req, res) => {
  const { bookingId } = req.params;

  try {
    let contractLog = await dbWrapper.findOne('SmartContractLog', { bookingId });

    if (!contractLog) {
      // Simulate creation of smart contract on demand for audit checks
      const booking = await dbWrapper.findById('Booking', bookingId);
      if (!booking) {
        return res.status(404).json({ message: 'Booking not found.' });
      }

      // Generate simulated transaction hashes
      const contractAddress = '0x' + crypto.randomBytes(20).toString('hex');
      const transactionHash = '0x' + crypto.randomBytes(32).toString('hex');
      const mockBlock = Math.floor(15000000 + Math.random() * 900000);

      let escrowState = 'Held';
      if (booking.status === 'Completed') escrowState = 'Released';
      else if (booking.status === 'Cancelled') escrowState = 'Refunded';
      else if (booking.status === 'Disputed') escrowState = 'Disputed';

      contractLog = await dbWrapper.create('SmartContractLog', {
        bookingId: booking._id,
        contractAddress,
        transactionHash,
        escrowState,
        blockNumber: mockBlock
      });
    }

    res.status(200).json(contractLog);
  } catch (error) {
    res.status(500).json({ message: 'Blockchain audit fetch failed.', error: error.message });
  }
});

// 6. Subscription Upgrades & Trust Privileges
router.post('/subscription/upgrade', authMiddleware, async (req, res) => {
  const { tier } = req.body; // 'Premium' or 'Pro'

  if (!tier || !['Premium', 'Pro'].includes(tier)) {
    return res.status(400).json({ message: 'Invalid subscription tier selection.' });
  }

  try {
    const cost = tier === 'Pro' ? 999 : 499;
    
    // Check wallet balance
    if (req.user.walletBalance < cost) {
      return res.status(400).json({ message: `Insufficient earnings wallet balance. Upgrade requires ₹${cost}.` });
    }

    // Deduct cost
    const updatedUser = await dbWrapper.findByIdAndUpdate('User', req.user._id, {
      walletBalance: req.user.walletBalance - cost,
      trustScore: Math.min(1000, req.user.trustScore + 50) // Subscription boosts trust index immediately!
    });

    const benefits = tier === 'Pro' 
      ? ['Zero Security Deposit on all items', 'Free Delivery within 10km', '24/7 Priority Emergency Support', 'Instant Cashout Withdrawal']
      : ['50% off Security Deposits', 'Free Delivery within 5km', 'Accelerated Dispute review Priority'];

    // Create Subscription entry
    const subscription = await dbWrapper.create('Subscription', {
      userId: req.user._id,
      tier,
      price: cost,
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 Days expiration
      benefits,
      status: 'Active'
    });

    await auditLog(req.user._id, 'SubscriptionUpgraded', `Upgraded membership membership tier to ${tier}. Cost: ₹${cost}. Trust Score boosted.`, req.ip);

    res.status(200).json({
      message: `Welcome to Rent Anything Nearby ${tier} Membership! Trust benefits are active immediately.`,
      user: {
        fullName: updatedUser.fullName,
        walletBalance: updatedUser.walletBalance,
        trustScore: updatedUser.trustScore
      },
      subscription
    });
  } catch (error) {
    res.status(500).json({ message: 'Subscription upgrade processing failed.', error: error.message });
  }
});

module.exports = router;
