const User = require('../models/User');
const KYCDocument = require('../models/KYCDocument');
const Product = require('../models/Product');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const Wallet = require('../models/Wallet');
const Chat = require('../models/Chat');
const Notification = require('../models/Notification');
const FraudReport = require('../models/FraudReport');
const Dispute = require('../models/Dispute');
const ActivityLog = require('../models/ActivityLog');
const Review = require('../models/Review');
const RentalInsurance = require('../models/RentalInsurance');
const Subscription = require('../models/Subscription');
const SmartContractLog = require('../models/SmartContractLog');
const mockDB = require('./mockDB');

const mongooseModels = {
  User,
  KYCDocument,
  Product,
  Booking,
  Payment,
  Wallet,
  Chat,
  Notification,
  FraudReport,
  Dispute,
  ActivityLog,
  Review,
  RentalInsurance,
  Subscription,
  SmartContractLog
};

const collectionMap = {
  User: 'users',
  KYCDocument: 'kycDocuments',
  Product: 'products',
  Booking: 'bookings',
  Payment: 'payments',
  Wallet: 'wallets',
  Chat: 'chats',
  Notification: 'notifications',
  FraudReport: 'fraudReports',
  Dispute: 'disputes',
  ActivityLog: 'activityLogs',
  Review: 'reviews',
  RentalInsurance: 'rentalInsurances',
  Subscription: 'subscriptions',
  SmartContractLog: 'smartContractLogs'
};

const dbWrapper = {
  find: async (modelName, query = {}) => {
    if (global.mongooseConnected) {
      return await mongooseModels[modelName].find(query);
    } else {
      return mockDB.find(collectionMap[modelName], query);
    }
  },

  findOne: async (modelName, query = {}) => {
    if (global.mongooseConnected) {
      return await mongooseModels[modelName].findOne(query);
    } else {
      return mockDB.findOne(collectionMap[modelName], query);
    }
  },

  findById: async (modelName, id) => {
    if (global.mongooseConnected) {
      return await mongooseModels[modelName].findById(id);
    } else {
      return mockDB.findById(collectionMap[modelName], id);
    }
  },

  create: async (modelName, data) => {
    if (global.mongooseConnected) {
      const Model = mongooseModels[modelName];
      const instance = new Model(data);
      return await instance.save();
    } else {
      return mockDB.create(collectionMap[modelName], data);
    }
  },

  findByIdAndUpdate: async (modelName, id, updates) => {
    if (global.mongooseConnected) {
      return await mongooseModels[modelName].findByIdAndUpdate(id, updates, { new: true });
    } else {
      return mockDB.findByIdAndUpdate(collectionMap[modelName], id, updates);
    }
  },

  delete: async (modelName, id) => {
    if (global.mongooseConnected) {
      return await mongooseModels[modelName].findByIdAndDelete(id);
    } else {
      return mockDB.delete(collectionMap[modelName], id);
    }
  },

  // Returns all raw objects for complex analytical logic
  getRawCollection: (modelName) => {
    return mockDB.collections[collectionMap[modelName]];
  }
};

module.exports = dbWrapper;
