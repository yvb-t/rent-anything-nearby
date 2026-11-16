const jwt = require('jsonwebtoken');
const dbWrapper = require('../config/dbWrapper');

const JWT_SECRET = process.env.JWT_SECRET || 'rent_anything_secret_key_12345';

const authMiddleware = async (req, res, next) => {
  const authHeader = req.header('Authorization');
  if (!authHeader) {
    return res.status(401).json({ message: 'No authorization token, access denied' });
  }

  const token = authHeader.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ message: 'Authentication failed, token missing' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await dbWrapper.findById('User', decoded.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.deviceBanned) {
      return res.status(403).json({ message: 'Your account/device has been suspended due to policy violations' });
    }

    req.user = user;
    req.token = token;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is invalid or expired' });
  }
};

const renterRoleMiddleware = (req, res, next) => {
  if (!req.user.roles.includes('Renter')) {
    return res.status(403).json({ message: 'Access denied: Renter privileges required' });
  }
  next();
};

const adminRoleMiddleware = (req, res, next) => {
  if (req.user.email !== 'admin@rentanything.com') {
    return res.status(403).json({ message: 'Access denied: Admin privileges required' });
  }
  next();
};

module.exports = {
  authMiddleware,
  renterRoleMiddleware,
  adminRoleMiddleware,
  JWT_SECRET
};
