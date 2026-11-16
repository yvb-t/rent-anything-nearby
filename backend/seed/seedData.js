// backend/seed/seedData.js

/**
 * Seed script for Rent Anything Nearby marketplace.
 * Run with: `node backend/seed/seedData.js`
 * It will populate collections: users, products, reviews, bookings, walletTransactions.
 */

const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

// Load models (ensure paths are correct)
const User = require('../models/User');
const Product = require('../models/Product');
const Review = require('../models/Review');
const Booking = require('../models/Booking');
const Wallet = require('../models/Wallet');

// Load JSON data files
const usersData = JSON.parse(fs.readFileSync(path.join(__dirname, 'users.json')));
const productsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'products.json')));
const reviewsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'reviews.json')));
const bookingsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'bookings.json')));
const walletsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'wallets.json')));

async function main() {
  // Connect to DB (use same env vars as the app)
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/rent_anything_nearby', {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
  console.log('✅ Connected to MongoDB');

  // Clear existing collections
  await Promise.all([
    User.deleteMany({}),
    Product.deleteMany({}),
    Review.deleteMany({}),
    Booking.deleteMany({}),
    Wallet.deleteMany({})
  ]);
  console.log('🧹 Cleared existing data');

  // Insert users
  const createdUsers = await User.insertMany(usersData);
  console.log(`👤 Inserted ${createdUsers.length} users`);

  // Insert products (reference ownerId from users)
  const createdProducts = await Product.insertMany(productsData);
  console.log(`📦 Inserted ${createdProducts.length} products`);

  // Insert reviews (link productId and reviewerId)
  const createdReviews = await Review.insertMany(reviewsData);
  console.log(`📝 Inserted ${createdReviews.length} reviews`);

  // Insert bookings (link productId & renterId)
  const createdBookings = await Booking.insertMany(bookingsData);
  console.log(`📅 Inserted ${createdBookings.length} bookings`);

  // Insert wallets (each user gets one wallet)
  const createdWallets = await Wallet.insertMany(walletsData);
  console.log(`💰 Inserted ${createdWallets.length} wallets`);

  mongoose.disconnect();
  console.log('🚪 Disconnected');
}

main().catch(err => {
  console.error('❌ Seed error', err);
  process.exit(1);
});
