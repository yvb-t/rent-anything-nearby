const dbWrapper = require('../config/dbWrapper');

const auditLog = async (userId, action, details, ipAddress = '127.0.0.1', severity = 'Info') => {
  try {
    await dbWrapper.create('ActivityLog', {
      userId,
      action,
      details,
      ipAddress,
      severity,
      createdAt: new Date()
    });
  } catch (error) {
    console.error('Failed to write audit log:', error.message);
  }
};

const auditMiddleware = (actionName) => {
  return async (req, res, next) => {
    const ip = req.ip || req.connection.remoteAddress || '127.0.0.1';
    const userId = req.user ? req.user._id : null;
    
    // Log the request
    await auditLog(
      userId,
      actionName,
      `API requested: ${req.method} ${req.originalUrl}. Payload size: ${JSON.stringify(req.body).length} characters.`,
      ip,
      'Info'
    );
    next();
  };
};

module.exports = {
  auditLog,
  auditMiddleware
};
