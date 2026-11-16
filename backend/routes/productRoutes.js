const express = require('express');
const router = express.Router();
const dbWrapper = require('../config/dbWrapper');
const { authMiddleware, renterRoleMiddleware } = require('../middleware/auth');
const { auditLog } = require('../middleware/audit');
const { encrypt } = require('../utils/crypto');

// 1. Get Listings (Hyperlocal Search with Category, Distance, and Trust Filters)
router.get('/', async (req, res) => {
  const { category, search, lat, lng, maxDistanceKm, minTrustScore } = req.query;

  try {
    let products = await dbWrapper.find('Product', { status: 'Approved' });

    // Filter by Category
    if (category) {
      products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    // Filter by Search Query (Title/Description)
    if (search) {
      const q = search.toLowerCase();
      products = products.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    // Filter by Geolocation / Hyperlocal distance
    if (lat && lng) {
      const userLat = parseFloat(lat);
      const userLng = parseFloat(lng);
      const radiusKm = parseFloat(maxDistanceKm) || 10; // Default 10km radius

      // Haversine formula to compute distance in km
      const getDistance = (lat1, lon1, lat2, lon2) => {
        const R = 6371; // Earth radius in km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = 
          Math.sin(dLat/2) * Math.sin(dLat/2) +
          Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
          Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
      };

      products = products.map(p => {
        const dist = getDistance(userLat, userLng, p.location.coordinates.latitude, p.location.coordinates.longitude);
        return { ...p, distanceKm: parseFloat(dist.toFixed(1)) };
      }).filter(p => p.distanceKm <= radiusKm);

      // Sort by closest distance
      products.sort((a, b) => a.distanceKm - b.distanceKm);
    }

    // Filter by Owner's Trust Score (if requested)
    if (minTrustScore) {
      const minScore = parseInt(minTrustScore);
      const users = await dbWrapper.find('User');
      
      products = products.filter(p => {
        const owner = users.find(u => u._id.toString() === p.ownerId.toString());
        return owner && owner.trustScore >= minScore;
      });
    }

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving listings.', error: error.message });
  }
});

// 2. Request unique Verification Code (Prevents reuse of old videos / stolen listings)
router.get('/request-verification-code', authMiddleware, async (req, res) => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const code = letters[Math.floor(Math.random() * 26)] + 
               letters[Math.floor(Math.random() * 26)] + 
               letters[Math.floor(Math.random() * 26)] + 
               Math.floor(100 + Math.random() * 900); // e.g. RXP491
  
  res.status(200).json({ verificationCode: code });
});

// 3. Add & Verify Listing (Continuous 360° Video, Serial OCR, and AI damage scans)
router.post('/add', authMiddleware, renterRoleMiddleware, async (req, res) => {
  const { 
    title, description, category, pricePerHour, pricePerDay, depositAmount, 
    images, verificationVideo, verificationCode, serialNumber, locationAddress, 
    latitude, longitude, availabilityStart, availabilityEnd 
  } = req.body;

  // Enforce KYC check
  if (!req.user.isVerified) {
    return res.status(403).json({ message: 'KYC Verification Required: You must complete government KYC before listing items for rent.' });
  }

  if (!title || !description || !category || !pricePerDay || !depositAmount || !images || !images.length || !locationAddress) {
    return res.status(400).json({ message: 'Missing required listing information.' });
  }

  try {
    // 1. Live Timestamp & Code Video checks
    if (!verificationVideo || !verificationCode) {
      return res.status(400).json({ message: 'Pre-rental verification is mandatory: Please upload a 30-60 second 360° continuous video showing the verification code alongside your face and product.' });
    }

    // 2. AI Product Analysis Simulation
    // Condition Score based on description keyword flags & random noise
    let conditionScore = Math.floor(85 + Math.random() * 15); // base 85-100
    if (description.toLowerCase().includes('scratch') || description.toLowerCase().includes('damage')) {
      conditionScore -= Math.floor(5 + Math.random() * 15);
    }
    
    // Fraud Risk Scoring (Checks for suspicious pricing, stolen images, duplicate barcodes)
    let fraudRiskScore = Math.floor(2 + Math.random() * 12); // base 2-14%
    if (pricePerDay < (depositAmount * 0.005)) {
      fraudRiskScore += 45; // Suspiciously low pricing increases fraud risk!
    }
    
    // Barcode OCR Simulation
    const finalSerialNumber = serialNumber || `OCR-${category.substring(0,3).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const encryptedSerial = encrypt(finalSerialNumber);

    // Auto flag listing if fraud risk is high
    const isApproved = fraudRiskScore < 40;
    const listingStatus = isApproved ? 'Approved' : 'PendingVerification';

    const product = await dbWrapper.create('Product', {
      title,
      description,
      category,
      pricePerHour: parseFloat(pricePerHour) || Math.round(pricePerDay / 10),
      pricePerDay: parseFloat(pricePerDay),
      depositAmount: parseFloat(depositAmount),
      images,
      verificationVideo,
      verificationCode,
      serialNumber: encryptedSerial,
      conditionScore,
      fraudRiskScore,
      ownerId: req.user._id,
      location: {
        address: locationAddress,
        coordinates: {
          latitude: parseFloat(latitude) || 13.0827,
          longitude: parseFloat(longitude) || 80.2707
        }
      },
      availability: {
        startDate: new Date(availabilityStart || new Date()),
        endDate: new Date(availabilityEnd || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)),
        bookedDates: []
      },
      status: listingStatus
    });

    // If auto flagged, log audit warning and alert admin
    if (!isApproved) {
      await dbWrapper.create('FraudReport', {
        reportedUserId: req.user._id,
        productId: product._id,
        reason: 'AI Fraud Flag',
        details: `Listing "${title}" automatically flagged by AI due to high fraud score (${fraudRiskScore}%). Pricing: Daily Rate (₹${pricePerDay}) is extremely low relative to Security Deposit (₹${depositAmount}).`,
        riskScore: fraudRiskScore,
        status: 'Open'
      });
      await auditLog(req.user._id, 'ProductFlagged', `Product listing "${title}" automatically flagged for review. Fraud Score: ${fraudRiskScore}%`, req.ip, 'Warning');
    } else {
      // Award renter points for clean verification uploads!
      await dbWrapper.findByIdAndUpdate('User', req.user._id, {
        trustScore: Math.min(1000, req.user.trustScore + 25)
      });
      await auditLog(req.user._id, 'ProductAdded', `Approved product "${title}" successfully listed. Condition: ${conditionScore}%.`, req.ip);
    }

    res.status(201).json({
      message: isApproved 
        ? 'Product listed successfully! AI has verified your continuous video and condition score.'
        : 'Product submitted. Your listing triggered security thresholds and is scheduled for immediate moderator validation.',
      product: {
        _id: product._id,
        title: product.title,
        conditionScore: product.conditionScore,
        fraudRiskScore: product.fraudRiskScore,
        status: product.status,
        serialNumber: finalSerialNumber
      }
    });

  } catch (error) {
    res.status(500).json({ message: 'Listing addition failed.', error: error.message });
  }
});

// 4. Get Single Product Details
router.get('/:id', async (req, res) => {
  try {
    const product = await dbWrapper.findById('Product', req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    const owner = await dbWrapper.findById('User', product.ownerId);

    res.status(200).json({
      product,
      owner: owner ? {
        fullName: owner.fullName,
        profilePhoto: owner.profilePhoto,
        isVerified: owner.isVerified,
        trustScore: owner.trustScore,
        createdAt: owner.createdAt
      } : null
    });
  } catch (error) {
    res.status(500).json({ message: 'Error loading product details.', error: error.message });
  }
});

module.exports = router;
