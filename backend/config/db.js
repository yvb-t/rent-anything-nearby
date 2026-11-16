const mongoose = require('mongoose');
const mockDB = require('./mockDB');

global.mongooseConnected = false;

const connectDB = async () => {
  try {
    const connUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/rent_anything';
    console.log(`Connecting to MongoDB at: ${connUri}...`);
    
    // Set a short timeout (3 seconds) so it doesn't block server startup if MongoDB isn't running
    await mongoose.connect(connUri, {
      serverSelectionTimeoutMS: 3000
    });
    
    global.mongooseConnected = true;
    console.log('MongoDB Connected Successfully!');
  } catch (error) {
    console.warn('------------------------------------------------------------');
    console.warn('WARNING: Failed to connect to MongoDB server.');
    console.warn('Reason:', error.message);
    console.warn('Rent Anything Nearby will run in MOCK DATABASE / MEMORY mode.');
    console.warn('All features, APIs, and Admin Dashboard will be fully functional.');
    console.warn('No external MongoDB setup is required to run the prototype.');
    console.warn('------------------------------------------------------------');
    global.mongooseConnected = false;
  }
};

module.exports = connectDB;
