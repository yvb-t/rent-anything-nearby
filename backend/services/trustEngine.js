// backend/services/trustEngine.js

/**
 * Simple placeholder AI Trust Score Engine.
 * In a production system this would aggregate metrics from many collections,
 * run an ML model (e.g., XGBoost) and store the result.
 * For now we implement a deterministic rule‑based calculation so the API works.
 */

const dbWrapper = require('../config/dbWrapper');
const TrustScore = require('../models/TrustScore');
const User = require('../models/User');
const Booking = require('../models/Booking');
const Review = require('../models/Review');

/**
 * Compute a trust score for a given user.
 * @param {String} userId - Mongo ObjectId string.
 * @returns {Promise<{score: number, tier: string}>}
 */
async function computeTrustScore(userId) {
  // Fetch basic data – placeholder aggregation
  const [user, bookings, reviews] = await Promise.all([
    User.findById(userId).lean(),
    Booking.find({ userId }).lean(),
    Review.find({ userId }).lean()
  ]);

  // Simple rule‑based factors (adjust weights as needed)
  let score = 300; // base score

  // Successful rentals factor
  const completedRentals = bookings.filter(b => b.status === 'Completed').length;
  score += completedRentals * 20;

  // Review quality factor (average rating out of 5)
  if (reviews.length) {
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    score += avgRating * 30; // rating 1‑5 adds up to 150
  }

  // Verification level boost
  if (user && user.isVerified) {
    score += 150;
  }

  // Clamp to 0‑1000
  score = Math.max(0, Math.min(1000, Math.round(score)));

  // Determine tier
  let tier = 'Bronze';
  if (score >= 800) tier = 'Platinum';
  else if (score >= 600) tier = 'Gold';
  else if (score >= 400) tier = 'Silver';

  // Upsert TrustScore document
  await TrustScore.findOneAndUpdate(
    { userId },
    { score, tier, lastUpdated: new Date() },
    { upsert: true, new: true }
  );

  return { score, tier };
}

module.exports = { computeTrustScore };
