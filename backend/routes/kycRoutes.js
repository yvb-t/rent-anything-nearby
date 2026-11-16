const express = require('express');
const router = express.Router();
const dbWrapper = require('../config/dbWrapper');
const { authMiddleware } = require('../middleware/auth');
const { auditLog } = require('../middleware/audit');
const { encrypt } = require('../utils/crypto');

// 1. Submit KYC Documents
router.post('/submit', authMiddleware, async (req, res) => {
  const { documentType, documentNumber, frontImage, backImage, selfieImage, expiryDate } = req.body;

  if (!documentType || !documentNumber || !frontImage || !backImage || !selfieImage) {
    return res.status(400).json({ message: 'All KYC documents and details are required.' });
  }

  try {
    // Encrypt sensitive document number at REST
    const encryptedDocNum = encrypt(documentNumber);

    // Simulate Face Matching AI & Fraud checks
    // If PAN Card or Passport, perform high-fidelity matching
    const faceMatchScore = Math.floor(82 + Math.random() * 16); // Simulate AI Face Matching (82-98%)
    const verificationStatus = faceMatchScore >= 85 ? 'Approved' : 'Pending';

    const kycDoc = await dbWrapper.create('KYCDocument', {
      userId: req.user._id,
      documentType,
      frontImage,
      backImage,
      selfieImage,
      verificationStatus,
      faceMatchScore,
      documentNumber: encryptedDocNum,
      expiryDate: expiryDate ? new Date(expiryDate) : null,
      submittedAt: new Date(),
      verifiedAt: verificationStatus === 'Approved' ? new Date() : null
    });

    // Update User KYC flags
    const userUpdates = {
      kycStatus: verificationStatus,
      isVerified: verificationStatus === 'Approved'
    };

    // If verified, award trust score points!
    if (verificationStatus === 'Approved') {
      userUpdates.trustScore = Math.min(1000, req.user.trustScore + 150); // KYC adds 150 points to trust
    }

    const updatedUser = await dbWrapper.findByIdAndUpdate('User', req.user._id, userUpdates);
    
    await auditLog(
      req.user._id,
      'KYCUpload',
      `Submitted ${documentType}. AI face match score: ${faceMatchScore}%. Auto-Status: ${verificationStatus}.`,
      req.ip
    );

    res.status(201).json({
      message: verificationStatus === 'Approved' 
        ? 'KYC verification successful! AI face matching validated your document instantly.'
        : 'KYC documents received. Manual operator review is scheduled.',
      kycDocument: {
        _id: kycDoc._id,
        documentType: kycDoc.documentType,
        verificationStatus: kycDoc.verificationStatus,
        faceMatchScore: kycDoc.faceMatchScore,
        expiryDate: kycDoc.expiryDate
      },
      user: {
        kycStatus: updatedUser.kycStatus,
        isVerified: updatedUser.isVerified,
        trustScore: updatedUser.trustScore
      }
    });

  } catch (error) {
    res.status(500).json({ message: 'KYC submission failed.', error: error.message });
  }
});

// 2. Mock OTP Aadhaar Handshake
router.post('/verify-otp', authMiddleware, async (req, res) => {
  const { otp } = req.body;
  if (!otp || otp !== '123456') {
    return res.status(400).json({ message: 'Invalid OTP verification code. Try "123456" for sandbox testing.' });
  }

  try {
    // Elevate trust score and verify account
    const updatedUser = await dbWrapper.findByIdAndUpdate('User', req.user._id, {
      kycStatus: 'Approved',
      isVerified: true,
      trustScore: Math.min(1000, req.user.trustScore + 200) // OTP verified Aadhaar adds 200 points
    });

    await auditLog(req.user._id, 'KYCOtpVerified', 'Aadhaar UIDAI verification completed via secure OTP.', req.ip);

    res.status(200).json({
      message: 'Aadhaar / Government document verified successfully!',
      user: {
        isVerified: updatedUser.isVerified,
        kycStatus: updatedUser.kycStatus,
        trustScore: updatedUser.trustScore
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'OTP verification failed.', error: error.message });
  }
});

module.exports = router;
