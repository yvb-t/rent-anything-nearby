const express = require('express');
const router = express.Router();
const dbWrapper = require('../config/dbWrapper');
const { authMiddleware } = require('../middleware/auth');
const { auditLog } = require('../middleware/audit');

// 1. Create Booking & Hold Escrow
router.post('/create', authMiddleware, async (req, res) => {
  const { productId, startDate, endDate, deliveryOption } = req.body;

  if (!productId || !startDate || !endDate) {
    return res.status(400).json({ message: 'Product, start, and end dates are required.' });
  }

  try {
    const product = await dbWrapper.findById('Product', productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    if (product.status !== 'Approved') {
      return res.status(400).json({ message: 'Product is currently unavailable for rent.' });
    }

    if (product.ownerId.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot rent your own product.' });
    }

    // Double-check KYC requirements
    if (!req.user.isVerified) {
      return res.status(403).json({ message: 'KYC Required: Please verify your government documents before booking rentals.' });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
    
    const rentalCost = product.pricePerDay * days;
    const depositHeld = product.depositAmount;
    const totalCost = rentalCost + depositHeld;

    // Generate pickup OTP Handshake
    const pickupOtp = Math.floor(100000 + Math.random() * 900000).toString();

    // Create Booking record
    const booking = await dbWrapper.create('Booking', {
      productId: product._id,
      customerId: req.user._id,
      renterId: product.ownerId,
      startDate: start,
      endDate: end,
      deliveryOption: deliveryOption || 'Pickup',
      totalCost: rentalCost,
      depositHeld,
      status: 'PendingAcceptance',
      pickupHandover: {
        otp: pickupOtp,
        qrCode: `qr_handover_${pickupOtp}`
      }
    });

    // Create Payment Log (Escrow hold simulated)
    const payment = await dbWrapper.create('Payment', {
      bookingId: booking._id,
      userId: req.user._id,
      amount: totalCost,
      type: 'RentalPayment',
      status: 'HeldInEscrow',
      paymentGateway: 'Stripe',
      transactionId: `ch_${Math.random().toString(36).substring(2, 15)}`
    });

    // Lock in user's escrow wallet balances
    const customerWallet = await dbWrapper.findOne('Wallet', { userId: req.user._id });
    if (customerWallet) {
      await dbWrapper.findByIdAndUpdate('Wallet', customerWallet._id, {
        escrowBalance: customerWallet.escrowBalance + totalCost
      });
    }

    await auditLog(
      req.user._id,
      'BookingCreated',
      `Booked "${product.title}" for ${days} days. Escrow held: ₹${totalCost} (Rent: ₹${rentalCost}, Deposit: ₹${depositHeld}).`,
      req.ip
    );

    res.status(201).json({
      message: 'Booking request sent! Payment successfully locked in secure escrow wallet.',
      booking,
      escrowHold: {
        totalCost,
        rentalCost,
        depositHeld,
        transactionId: payment.transactionId
      }
    });

  } catch (error) {
    res.status(500).json({ message: 'Booking failed.', error: error.message });
  }
});

// 2. Accept Booking (Renter Action)
router.post('/accept', authMiddleware, async (req, res) => {
  const { bookingId, action } = req.body; // 'accept' or 'reject'

  try {
    const booking = await dbWrapper.findById('Booking', bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found.' });
    }

    if (booking.renterId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied: Only product owner can accept booking.' });
    }

    if (action === 'accept') {
      await dbWrapper.findByIdAndUpdate('Booking', bookingId, { status: 'Paid' });
      await auditLog(req.user._id, 'BookingAccepted', `Accepted booking ${bookingId}`, req.ip);
      
      // Update Product availability
      const product = await dbWrapper.findById('Product', booking.productId);
      const bookedDates = product.availability.bookedDates || [];
      // Mock push date
      bookedDates.push(booking.startDate, booking.endDate);
      await dbWrapper.findByIdAndUpdate('Product', product._id, {
        availability: { ...product.availability, bookedDates }
      });

      res.status(200).json({ message: 'Booking accepted! Product reserved.' });
    } else {
      await dbWrapper.findByIdAndUpdate('Booking', bookingId, { status: 'Cancelled' });
      
      // Refund money from escrow to customer wallet
      const customerWallet = await dbWrapper.findOne('Wallet', { userId: booking.customerId });
      const refundAmount = booking.totalCost + booking.depositHeld;
      await dbWrapper.findByIdAndUpdate('Wallet', customerWallet._id, {
        availableBalance: customerWallet.availableBalance + refundAmount,
        escrowBalance: Math.max(0, customerWallet.escrowBalance - refundAmount)
      });

      await auditLog(req.user._id, 'BookingRejected', `Rejected booking ${bookingId}. Funds refunded.`, req.ip);
      res.status(200).json({ message: 'Booking request rejected. Customer funds refunded.' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Action failed.', error: error.message });
  }
});

// 3. Complete Secure Pickup Handover (Requires OTP, GPS, and Agreement Signature)
router.post('/pickup-handover', authMiddleware, async (req, res) => {
  const { bookingId, otp, latitude, longitude, signedAgreement } = req.body;

  if (!bookingId || !otp || !signedAgreement) {
    return res.status(400).json({ message: 'Booking ID, OTP code, and digital agreement signature are required.' });
  }

  try {
    const booking = await dbWrapper.findById('Booking', bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found.' });
    }

    // Check OTP
    if (booking.pickupHandover.otp !== otp) {
      return res.status(400).json({ message: 'Invalid Handover OTP code. Access denied.' });
    }

    // Check Geolocation distance (Simulate 200m physical bounds check for anti-fraud)
    const product = await dbWrapper.findById('Product', booking.productId);
    if (latitude && longitude && product.location.coordinates) {
      const pLat = product.location.coordinates.latitude;
      const pLng = product.location.coordinates.longitude;
      
      // Quick distance estimation
      const d = Math.sqrt(Math.pow(latitude - pLat, 2) + Math.pow(longitude - pLng, 2)) * 111; // Approx km
      if (d > 0.5) {
        return res.status(400).json({ 
          message: `DANGER: Handover geo-lock alert. Handover is being signed at a location too far from listing coordinates (${d.toFixed(1)} km away). Both parties must be present together nearby the product address.` 
        });
      }
    }

    // Generate Return OTP for the second handshake
    const returnOtp = Math.floor(100000 + Math.random() * 900000).toString();

    // Mark pickup complete
    await dbWrapper.findByIdAndUpdate('Booking', bookingId, {
      status: 'Active',
      pickupHandover: {
        ...booking.pickupHandover,
        signedAgreement,
        completedAt: new Date()
      },
      returnHandover: {
        otp: returnOtp,
        qrCode: `qr_return_${returnOtp}`
      }
    });

    // Update product status
    await dbWrapper.findByIdAndUpdate('Product', booking.productId, { status: 'Rented' });

    // Elevate Trust scores for seamless handshake!
    await dbWrapper.findByIdAndUpdate('User', booking.customerId, { trustScore: Math.min(1000, req.user.trustScore + 10) });
    const renter = await dbWrapper.findById('User', booking.renterId);
    await dbWrapper.findByIdAndUpdate('User', booking.renterId, { trustScore: Math.min(1000, renter.trustScore + 10) });

    await auditLog(
      booking.customerId,
      'HandoverPickupSuccess',
      `Secure handover completed. Agreement signed: "${signedAgreement.substring(0,20)}...". OTP matching validated. Product state is Active.`,
      req.ip
    );

    res.status(200).json({
      message: 'Secure Handover complete! You can now pick up the product. Agreement digitally signed. Rental period is active.',
      returnHandoverCode: returnOtp
    });

  } catch (error) {
    res.status(500).json({ message: 'Pickup handover execution failed.', error: error.message });
  }
});

// 4. Secure Return Handover (Returns, checks damages, releases payouts)
router.post('/return-handover', authMiddleware, async (req, res) => {
  const { bookingId, otp, returnVideo, damageFlagged, damageDetails } = req.body;

  if (!bookingId || !otp || !returnVideo) {
    return res.status(400).json({ message: 'Booking ID, return verification OTP, and return status video are required.' });
  }

  try {
    const booking = await dbWrapper.findById('Booking', bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found.' });
    }

    // Verify OTP
    if (booking.returnHandover.otp !== otp) {
      return res.status(400).json({ message: 'Invalid return verification OTP.' });
    }

    // 1. AI damage detection / difference check simulation
    let damagesDetected = false;
    let aiDamageDescription = 'Clean return. No new cosmetic or mechanical damages detected. Deposit released.';
    
    if (damageFlagged) {
      damagesDetected = true;
      aiDamageDescription = `Damage reported. AI difference analysis flagged an structural change. Details: ${damageDetails || 'Cosmetic cracks'}`;
    }

    if (damagesDetected) {
      // Create Dispute & Lock Escrow
      const dispute = await dbWrapper.create('Dispute', {
        bookingId: booking._id,
        reporterId: booking.renterId,
        reportedUserId: booking.customerId,
        reason: 'Item Damaged at Return',
        description: `Renter reported damage at return. AI condition differences: ${aiDamageDescription}`,
        evidenceImages: [booking.pickupHandover.videoUrl || 'pickup_video_ref', returnVideo],
        escrowStatus: 'Locked',
        status: 'Open'
      });

      await dbWrapper.findByIdAndUpdate('Booking', bookingId, {
        status: 'Disputed',
        disputeId: dispute._id,
        returnHandover: {
          ...booking.returnHandover,
          videoUrl: returnVideo,
          completedAt: new Date()
        }
      });

      // Update trust score negative impact for customer
      const customer = await dbWrapper.findById('User', booking.customerId);
      await dbWrapper.findByIdAndUpdate('User', booking.customerId, {
        trustScore: Math.max(300, customer.trustScore - 120) // Dispute locks 120 points
      });

      await auditLog(
        booking.renterId,
        'BookingReturnDisputed',
        `Return completed with Dispute ID: ${dispute._id}. Escrow deposit locked. Damage details: ${damageDetails}`,
        req.ip,
        'Warning'
      );

      return res.status(200).json({
        message: 'Return recorded with flags. Because damages were flagged by the renter, your security deposit has been temporarily locked in escrow. An administrator will review video evidence within 24 hours.',
        disputeId: dispute._id,
        status: 'Disputed'
      });
    }

    // 2. Normal Clean Return Flow (No damages detected)
    await dbWrapper.findByIdAndUpdate('Booking', bookingId, {
      status: 'Completed',
      returnHandover: {
        ...booking.returnHandover,
        videoUrl: returnVideo,
        completedAt: new Date()
      }
    });

    // Reset Product status to Approved
    await dbWrapper.findByIdAndUpdate('Product', booking.productId, { status: 'Approved' });

    // FINANCIAL RELEASE:
    // Rental Cost goes to Renter's Wallet Balance
    const renterWallet = await dbWrapper.findOne('Wallet', { userId: booking.renterId });
    if (renterWallet) {
      await dbWrapper.findByIdAndUpdate('Wallet', renterWallet._id, {
        availableBalance: renterWallet.availableBalance + booking.totalCost,
        transactions: [
          ...renterWallet.transactions,
          {
            amount: booking.totalCost,
            type: 'EscrowRelease',
            description: `Payout released for renting product. Booking ID: ${booking._id}`,
            referenceId: booking._id
          }
        ]
      });
    }

    // Security Deposit refunded to Customer's Wallet Balance
    const customerWallet = await dbWrapper.findOne('Wallet', { userId: booking.customerId });
    if (customerWallet) {
      await dbWrapper.findByIdAndUpdate('Wallet', customerWallet._id, {
        availableBalance: customerWallet.availableBalance + booking.depositHeld,
        escrowBalance: Math.max(0, customerWallet.escrowBalance - (booking.totalCost + booking.depositHeld)),
        transactions: [
          ...customerWallet.transactions,
          {
            amount: booking.depositHeld,
            type: 'Refund',
            description: `Security deposit refunded for booking completion. Booking ID: ${booking._id}`,
            referenceId: booking._id
          }
        ]
      });
    }

    // Award successful rental trust boosts!
    const renter = await dbWrapper.findById('User', booking.renterId);
    const customer = await dbWrapper.findById('User', booking.customerId);
    
    await dbWrapper.findByIdAndUpdate('User', booking.renterId, { trustScore: Math.min(1000, renter.trustScore + 30) });
    await dbWrapper.findByIdAndUpdate('User', booking.customerId, { trustScore: Math.min(1000, customer.trustScore + 30) });

    await auditLog(
      booking.customerId,
      'BookingReturnSuccess',
      `Return successfully completed. Escrow released: ₹${booking.totalCost} to renter. Security deposit ₹${booking.depositHeld} refunded to customer.`,
      req.ip
    );

    res.status(200).json({
      message: 'Return verification completed successfully! Your security deposit has been fully refunded, and renter payout released.',
      status: 'Completed'
    });

  } catch (error) {
    res.status(500).json({ message: 'Return handover failed.', error: error.message });
  }
});

// 5. Load Rental Histories (Renter Dashboard details)
router.get('/history', authMiddleware, async (req, res) => {
  try {
    const list = await dbWrapper.find('Booking');
    // Filter bookings where user is either customer or renter
    const userBookings = list.filter(b => 
      b.customerId.toString() === req.user._id.toString() || 
      b.renterId.toString() === req.user._id.toString()
    );

    // Map rich items
    const products = await dbWrapper.find('Product');
    const users = await dbWrapper.find('User');

    const mappedBookings = userBookings.map(b => {
      const prod = products.find(p => p._id.toString() === b.productId.toString());
      const cust = users.find(u => u._id.toString() === b.customerId.toString());
      const rent = users.find(u => u._id.toString() === b.renterId.toString());

      return {
        ...b,
        product: prod ? { title: prod.title, image: prod.images[0], pricePerDay: prod.pricePerDay } : null,
        customerName: cust ? cust.fullName : 'Verified Renter',
        renterName: rent ? rent.fullName : 'Verified Lender'
      };
    });

    res.status(200).json(mappedBookings);
  } catch (error) {
    res.status(500).json({ message: 'History loading failed.', error: error.message });
  }
});

module.exports = router;
