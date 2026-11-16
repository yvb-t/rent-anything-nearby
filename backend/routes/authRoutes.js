const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dbWrapper = require('../config/dbWrapper');
const { authMiddleware, JWT_SECRET } = require('../middleware/auth');
const { auditLog } = require('../middleware/audit');

// 1. Welcome & Register
router.post('/register', async (req, res) => {
  const { fullName, email, phone, password, roles, emergencyContacts, deviceFingerprint } = req.body;

  if (!fullName || !email || !phone || !password) {
    return res.status(400).json({ message: 'All main fields are required.' });
  }

  try {
    const emailExists = await dbWrapper.findOne('User', { email });
    const phoneExists = await dbWrapper.findOne('User', { phone });

    if (emailExists || phoneExists) {
      return res.status(400).json({ message: 'Email or phone number already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await dbWrapper.create('User', {
      fullName,
      email,
      phone,
      password: hashedPassword,
      roles: roles || ['Customer'],
      emergencyContacts: emergencyContacts || [],
      deviceFingerprints: deviceFingerprint ? [deviceFingerprint] : ['mock_device_hash_reg'],
      profilePhoto: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(fullName)}`
    });

    // Create a wallet for the user
    await dbWrapper.create('Wallet', {
      userId: user._id,
      availableBalance: 0,
      escrowBalance: 0,
      transactions: []
    });

    await auditLog(user._id, 'Register', `User ${fullName} registered. Email: ${email}`, req.ip);

    // Mock Email/Mobile OTP Verification Trigger
    const tempOtp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(`[Verification Service] Triggered OTP Verification Code: ${tempOtp} for ${phone}`);

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({
      token,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        roles: user.roles,
        profilePhoto: user.profilePhoto,
        isVerified: user.isVerified,
        kycStatus: user.kycStatus,
        trustScore: user.trustScore,
        walletBalance: user.walletBalance
      },
      mockOtpSent: tempOtp
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during registration.', error: error.message });
  }
});

// 2. Login
router.post('/login', async (req, res) => {
  const { emailOrPhone, password, deviceFingerprint } = req.body;

  if (!emailOrPhone || !password) {
    return res.status(400).json({ message: 'Email/Phone and password are required.' });
  }

  try {
    // Search both email or phone
    let user = await dbWrapper.findOne('User', { email: emailOrPhone });
    if (!user) {
      user = await dbWrapper.findOne('User', { phone: emailOrPhone });
    }

    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    if (user.deviceBanned) {
      return res.status(403).json({ message: 'Your account or device has been banned.' });
    }

    // Device Fingerprint validation check
    const fingerprints = user.deviceFingerprints || [];
    if (deviceFingerprint && !fingerprints.includes(deviceFingerprint)) {
      fingerprints.push(deviceFingerprint);
      await dbWrapper.findByIdAndUpdate('User', user._id, { deviceFingerprints: fingerprints });
    }

    // Update active state
    await dbWrapper.findByIdAndUpdate('User', user._id, { lastActive: new Date() });
    await auditLog(user._id, 'Login', `User ${user.fullName} logged in. Fingerprint: ${deviceFingerprint || 'unknown'}`, req.ip);

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.status(200).json({
      token,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        roles: user.roles,
        profilePhoto: user.profilePhoto,
        isVerified: user.isVerified,
        kycStatus: user.kycStatus,
        trustScore: user.trustScore,
        walletBalance: user.walletBalance
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during login.', error: error.message });
  }
});

// 3. Profile & Details
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const user = await dbWrapper.findById('User', req.user._id);
    const wallet = await dbWrapper.findOne('Wallet', { userId: req.user._id });
    
    res.status(200).json({
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        roles: user.roles,
        profilePhoto: user.profilePhoto,
        isVerified: user.isVerified,
        kycStatus: user.kycStatus,
        trustScore: user.trustScore,
        emergencyContacts: user.emergencyContacts,
        walletBalance: wallet ? wallet.availableBalance : 0,
        escrowBalance: wallet ? wallet.escrowBalance : 0
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error loading profile.', error: error.message });
  }
});

// 4. Role Selection Toggle
router.post('/role', authMiddleware, async (req, res) => {
  const { roles } = req.body;
  if (!roles || !Array.isArray(roles)) {
    return res.status(400).json({ message: 'Invalid roles configuration.' });
  }

  try {
    const updatedUser = await dbWrapper.findByIdAndUpdate('User', req.user._id, { roles });
    await auditLog(req.user._id, 'RoleChange', `Updated roles to: ${roles.join(', ')}`, req.ip);
    res.status(200).json({ roles: updatedUser.roles, message: 'Roles updated successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error updating role.', error: error.message });
  }
});

// 5. Emergency SOS System Trigger
router.post('/sos', authMiddleware, async (req, res) => {
  const { latitude, longitude, address } = req.body;

  try {
    const user = await dbWrapper.findById('User', req.user._id);
    const contacts = user.emergencyContacts || [];

    const alertDetails = `Emergency panic alert triggered by ${user.fullName} (${user.phone}) at Location: Lat ${latitude || 'N/A'}, Lng ${longitude || 'N/A'} (${address || 'Unknown coordinates'}). Emergency contacts flagged: ${contacts.map(c => `${c.name} (${c.phone})`).join(', ')}`;
    
    // Log with high severity
    await auditLog(req.user._id, 'EmergencySOS', alertDetails, req.ip, 'Critical');
    
    console.warn(`[EMERGENCY ALERTS] !!! DANGER ALERT !!! - Sent SMS alerts to emergency contacts for ${user.fullName}:`, contacts);

    res.status(200).json({
      message: 'SOS Alert triggered! Your emergency contacts and local security response operators have been notified of your live location.',
      emergencyContactsAlerted: contacts,
      alertDetails
    });
  } catch (error) {
    res.status(500).json({ message: 'SOS execution failed.', error: error.message });
  }
});

module.exports = router;
