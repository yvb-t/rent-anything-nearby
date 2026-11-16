const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'database.json');

// In-Memory Collections
const collections = {
  users: [],
  kycDocuments: [],
  products: [],
  bookings: [],
  payments: [],
  wallets: [],
  chats: [],
  notifications: [],
  fraudReports: [],
  disputes: [],
  activityLogs: [],
  reviews: [],
  rentalInsurances: [],
  subscriptions: [],
  smartContractLogs: []
};

// Seed Helper
function generateId() {
  return crypto.randomBytes(12).toString('hex');
}

// Pre-seeded Users
const seedUsers = [
  {
    _id: "u11111111111111111111111",
    fullName: "Arjun Kumar",
    email: "arjun@example.com",
    phone: "9876543210",
    password: "$2a$10$sQsoiArJGra1vnA1iqaVK.A8UWKUQvloy9jTanFYAeJvd/pNT70T6", // "password123" hashed
    roles: ["Customer", "Renter"],
    profilePhoto: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80",
    isVerified: true,
    kycStatus: "Approved",
    trustScore: 920,
    walletBalance: 4500,
    escrowBalance: 0,
    createdAt: new Date("2026-01-10"),
    emergencyContacts: [{ name: "Rajesh Kumar", phone: "9876543211", relation: "Father" }],
    deviceBanned: false,
    lastActive: new Date()
  },
  {
    _id: "u22222222222222222222222",
    fullName: "Priya Sharma",
    email: "priya@example.com",
    phone: "9123456789",
    password: "$2a$10$sQsoiArJGra1vnA1iqaVK.A8UWKUQvloy9jTanFYAeJvd/pNT70T6",
    roles: ["Customer", "Renter"],
    profilePhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    isVerified: true,
    kycStatus: "Approved",
    trustScore: 880,
    walletBalance: 2000,
    escrowBalance: 0,
    createdAt: new Date("2026-02-15"),
    emergencyContacts: [{ name: "Anil Sharma", phone: "9123456780", relation: "Brother" }],
    deviceBanned: false,
    lastActive: new Date()
  },
  {
    _id: "u33333333333333333333333",
    fullName: "Vikram Singh",
    email: "vikram@example.com",
    phone: "9000000001",
    password: "$2a$10$sQsoiArJGra1vnA1iqaVK.A8UWKUQvloy9jTanFYAeJvd/pNT70T6",
    roles: ["Customer"],
    profilePhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    isVerified: false,
    kycStatus: "Pending",
    trustScore: 600,
    walletBalance: 0,
    escrowBalance: 0,
    createdAt: new Date("2026-05-01"),
    emergencyContacts: [],
    deviceBanned: false,
    lastActive: new Date()
  },
  {
    _id: "admin1111111111111111111",
    fullName: "RentAnything Admin",
    email: "admin@rentanything.com",
    phone: "9999999999",
    password: "$2a$10$sQsoiArJGra1vnA1iqaVK.A8UWKUQvloy9jTanFYAeJvd/pNT70T6",
    roles: ["Customer", "Renter"],
    profilePhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80",
    isVerified: true,
    kycStatus: "Approved",
    trustScore: 1000,
    walletBalance: 0,
    escrowBalance: 0,
    createdAt: new Date("2026-01-01"),
    emergencyContacts: [],
    deviceBanned: false,
    lastActive: new Date()
  }
];

// Pre-seeded Wallets
const seedWallets = [
  { userId: "u11111111111111111111111", availableBalance: 4500, escrowBalance: 0, transactions: [] },
  { userId: "u22222222222222222222222", availableBalance: 2000, escrowBalance: 0, transactions: [] },
  { userId: "u33333333333333333333333", availableBalance: 0, escrowBalance: 0, transactions: [] }
];

// Pre-seeded Products
const seedProducts = [
  {
    _id: "p11111111111111111111111",
    title: "Sony PlayStation 5 (DualSense Bundle)",
    description: "PlayStation 5 Disc Edition with 2 DualSense controllers, FIFA 25, and Marvel's Spider-Man 2. Perfect condition, continuous video verification verified by AI.",
    category: "Gaming",
    pricePerHour: 50,
    pricePerDay: 400,
    depositAmount: 5000,
    images: [
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80"
    ],
    verificationVideo: "https://assets.mixkit.co/videos/preview/mixkit-gaming-console-controller-close-up-40348-large.mp4",
    verificationCode: "RXP491",
    serialNumber: "PS5-83749204-B",
    conditionScore: 96,
    fraudRiskScore: 4,
    ownerId: "u11111111111111111111111",
    location: {
      address: "Palazzo Apartments, Adyar, Chennai, Tamil Nadu",
      coordinates: { latitude: 13.0067, longitude: 80.2578 }
    },
    availability: {
      startDate: new Date("2026-05-01"),
      endDate: new Date("2026-12-31"),
      bookedDates: []
    },
    status: "Approved",
    createdAt: new Date("2026-05-10")
  },
  {
    _id: "p22222222222222222222222",
    title: "DJI Mavic Air 2 Fly More Combo",
    description: "Ultra-sharp 4K/60fps video, 34-min max flight time, HDR, FocusTrack. Includes 3 batteries, charger, and carrying bag. Invoices and serial numbers registered.",
    category: "Camera & Creator Gear",
    pricePerHour: 150,
    pricePerDay: 1200,
    depositAmount: 15000,
    images: [
      "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=600&q=80"
    ],
    verificationVideo: "https://assets.mixkit.co/videos/preview/mixkit-drone-flying-over-forest-42409-large.mp4",
    verificationCode: "DRN729",
    serialNumber: "DJI-MA2-98317392",
    conditionScore: 92,
    fraudRiskScore: 7,
    ownerId: "u22222222222222222222222",
    location: {
      address: "Eldams Road, Alwarpet, Chennai, Tamil Nadu",
      coordinates: { latitude: 13.0333, longitude: 80.2500 }
    },
    availability: {
      startDate: new Date("2026-05-01"),
      endDate: new Date("2026-12-31"),
      bookedDates: []
    },
    status: "Approved",
    createdAt: new Date("2026-05-12")
  },
  {
    _id: "p33333333333333333333333",
    title: "Canon EOS R5 Mirrorless Camera",
    description: "Professional mirrorless camera with 45MP resolution, 8K video support. Body only. Rental contract and live video handshake verification required before pickup.",
    category: "Camera & Creator Gear",
    pricePerHour: 250,
    pricePerDay: 2000,
    depositAmount: 25000,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80"
    ],
    verificationVideo: "",
    verificationCode: "CAM813",
    serialNumber: "CAN-R5-8837190",
    conditionScore: 98,
    fraudRiskScore: 3,
    ownerId: "u11111111111111111111111",
    location: {
      address: "Besant Nagar Beach, Chennai, Tamil Nadu",
      coordinates: { latitude: 13.0003, longitude: 80.2684 }
    },
    availability: {
      startDate: new Date("2026-05-01"),
      endDate: new Date("2026-12-31"),
      bookedDates: []
    },
    status: "Approved",
    createdAt: new Date("2026-05-14")
  },
  {
    _id: "p44444444444444444444444",
    title: "Decathlon Riverside 120 Cycle",
    description: "Versatile hybrid bicycle, medium frame size, suitable for heights 5'4\" to 5'9\". Includes front basket, bell, and lock. Excellent for city riding and college daily commute.",
    category: "Vehicles",
    pricePerHour: 20,
    pricePerDay: 120,
    depositAmount: 1500,
    images: [
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80"
    ],
    verificationVideo: "",
    verificationCode: "CYC091",
    serialNumber: "DEC-RIV-028491",
    conditionScore: 88,
    fraudRiskScore: 5,
    ownerId: "u22222222222222222222222",
    location: {
      address: "IIT Madras Campus, Guindy, Chennai, Tamil Nadu",
      coordinates: { latitude: 12.9915, longitude: 80.2336 }
    },
    availability: {
      startDate: new Date("2026-05-01"),
      endDate: new Date("2026-12-31"),
      bookedDates: []
    },
    status: "Approved",
    createdAt: new Date("2026-05-15")
  },
  {
    _id: "p55555555555555555555555",
    title: "MacBook Pro 16\" (M3 Max, 36GB, 1TB)",
    description: "Ultimate creator machine for coding, 3D rendering, and heavy video editing. Strict Aadhaar + PAN government verification required. Fully secure escrow protected.",
    category: "Electronics",
    pricePerHour: 400,
    pricePerDay: 3000,
    depositAmount: 40000,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80"
    ],
    verificationVideo: "",
    verificationCode: "MAC309",
    serialNumber: "APL-M3M-7389201",
    conditionScore: 99,
    fraudRiskScore: 2,
    ownerId: "u11111111111111111111111",
    location: {
      address: "Tidel Park, Tharamani, Chennai, Tamil Nadu",
      coordinates: { latitude: 12.9894, longitude: 80.2483 }
    },
    availability: {
      startDate: new Date("2026-05-01"),
      endDate: new Date("2026-12-31"),
      bookedDates: []
    },
    status: "Approved",
    createdAt: new Date("2026-05-16")
  }
];

// Pre-seeded Bookings
const seedBookings = [
  {
    _id: "b11111111111111111111111",
    productId: "p11111111111111111111111",
    customerId: "u22222222222222222222222",
    renterId: "u11111111111111111111111",
    startDate: new Date("2026-05-18"),
    endDate: new Date("2026-05-20"),
    deliveryOption: "Pickup",
    totalCost: 800,
    depositHeld: 5000,
    status: "Completed",
    pickupHandover: { otp: "381940", qrCode: "qr_handover_381940", signedAgreement: "arjun_sig_base64", completedAt: new Date("2026-05-18T10:00:00Z") },
    returnHandover: { otp: "882710", qrCode: "qr_return_882710", signedAgreement: "priya_return_sig_base64", completedAt: new Date("2026-05-20T18:00:00Z") },
    createdAt: new Date("2026-05-17")
  },
  {
    _id: "b22222222222222222222222",
    productId: "p22222222222222222222222",
    customerId: "u11111111111111111111111",
    renterId: "u22222222222222222222222",
    startDate: new Date("2026-05-22"),
    endDate: new Date("2026-05-24"),
    deliveryOption: "Pickup",
    totalCost: 2400,
    depositHeld: 15000,
    status: "Paid",
    pickupHandover: { otp: "492019", qrCode: "qr_handover_492019" },
    createdAt: new Date("2026-05-20")
  }
];

// Pre-seeded Chats
const seedChats = [
  {
    _id: "chat1111111111111111111111",
    bookingId: "b22222222222222222222222",
    participants: ["u11111111111111111111111", "u22222222222222222222222"],
    messages: [
      { senderId: "u11111111111111111111111", messageText: "Hi Priya! I just booked your DJI drone. Excited to use it this weekend.", createdAt: new Date("2026-05-20T14:00:00Z") },
      { senderId: "u22222222222222222222222", messageText: "Hey Arjun! Thanks for booking. The drone is fully charged, and batteries are boxed. KYC is verified on both our sides.", createdAt: new Date("2026-05-20T14:05:00Z") },
      { senderId: "u11111111111111111111111", messageText: "Awesome. I'll pick it up around 10 AM on Friday. I'll share the Handover OTP during pickup.", createdAt: new Date("2026-05-20T14:10:00Z") },
      { senderId: "u22222222222222222222222", messageText: "Sounds perfect. See you then! Keep your government ID and OTP handy.", createdAt: new Date("2026-05-20T14:12:00Z") }
    ],
    lastMessageAt: new Date("2026-05-20T14:12:00Z")
  }
];

// Pre-seeded advanced architectural data
const seedSubscriptions = [
  {
    _id: "sub_1",
    userId: "u11111111111111111111111",
    tier: "Premium",
    price: 499,
    startDate: new Date("2026-05-01"),
    endDate: new Date("2026-06-01"),
    benefits: ["Zero Security Deposit", "Free Delivery Proximity", "Double Trust Score Boosts"],
    status: "Active"
  }
];

const seedInsurances = [
  {
    _id: "ins_1",
    bookingId: "b11111111111111111111111",
    policyNumber: "POL-RENT-837492",
    coverageAmount: 10000,
    premiumAmount: 150,
    status: "Expired"
  }
];

const seedSmartContracts = [
  {
    _id: "sc_1",
    bookingId: "b11111111111111111111111",
    contractAddress: "0x83749204bf48d82d49ef59ab293e8e203498f39b",
    transactionHash: "0x98f828a2b37492c19e3498cfc2837f48e29a3e20d7f48d82db49e29a3c202021",
    escrowState: "Released",
    blockNumber: 15482928,
    timestamp: new Date("2026-05-18T10:00:00Z")
  }
];

const sampleData = require('./sampleData.json');

// Attempt to load database from disk, or initialize with seed data
let isDbLoaded = false;
if (fs.existsSync(DB_FILE)) {
  try {
    const rawData = fs.readFileSync(DB_FILE, 'utf8');
    const parsedData = JSON.parse(rawData);
    // Restore dates properly
    for (let key in parsedData) {
      if (collections[key]) {
        collections[key] = parsedData[key].map(item => {
          if (item.createdAt) item.createdAt = new Date(item.createdAt);
          if (item.updatedAt) item.updatedAt = new Date(item.updatedAt);
          if (item.timestamp) item.timestamp = new Date(item.timestamp);
          if (item.lastActive) item.lastActive = new Date(item.lastActive);
          return item;
        });
      }
    }
    isDbLoaded = true;
    console.log('[mockDB] Successfully loaded persistent database from database.json');
  } catch (error) {
    console.error('[mockDB] Failed to load database.json, falling back to seed data.', error);
  }
}

if (!isDbLoaded) {
  // Load seed data into collections
  collections.users = [...seedUsers, ...sampleData.users];
  collections.wallets = [...seedWallets, ...sampleData.wallets];
  collections.products = [...seedProducts, ...sampleData.products];
  collections.reviews = [...sampleData.reviews];
  collections.bookings = [...seedBookings];
  collections.chats = [...seedChats];
  collections.subscriptions = [...seedSubscriptions];
  collections.rentalInsurances = [...seedInsurances];
  collections.smartContractLogs = [...seedSmartContracts];

  // Add first log
  collections.activityLogs.push({
    _id: generateId(),
    userId: "admin1111111111111111111",
    action: "SystemStart",
    details: "Hyperlocal P2P marketplace backend started in local verification mode.",
    ipAddress: "127.0.0.1",
    userAgent: "System Engine",
    severity: "Info",
    createdAt: new Date()
  });
  
  // Persist initial state
  fs.writeFileSync(DB_FILE, JSON.stringify(collections, null, 2));
  console.log('[mockDB] Initialized new persistent database at database.json');
}

const saveToDisk = () => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(collections, null, 2));
  } catch (error) {
    console.error('[mockDB] Failed to save to disk', error);
  }
};

// Database API Implementation
const mockDB = {
  // Common functions
  find: (collectionName, query = {}) => {
    let list = collections[collectionName] || [];
    // Basic filter
    return list.filter(item => {
      for (let key in query) {
        if (query[key] !== undefined && item[key] !== query[key]) {
          return false;
        }
      }
      return true;
    });
  },

  findOne: (collectionName, query = {}) => {
    const results = mockDB.find(collectionName, query);
    return results[0] || null;
  },

  findById: (collectionName, id) => {
    return collections[collectionName].find(item => item._id === id) || null;
  },

  create: (collectionName, data) => {
    const newItem = {
      _id: generateId(),
      createdAt: new Date(),
      ...data
    };
    collections[collectionName].push(newItem);
    saveToDisk();
    return newItem;
  },

  findByIdAndUpdate: (collectionName, id, updates) => {
    const index = collections[collectionName].findIndex(item => item._id === id);
    if (index !== -1) {
      collections[collectionName][index] = {
        ...collections[collectionName][index],
        ...updates
      };
      saveToDisk();
      return collections[collectionName][index];
    }
    return null;
  },

  delete: (collectionName, id) => {
    const index = collections[collectionName].findIndex(item => item._id === id);
    if (index !== -1) {
      const removed = collections[collectionName].splice(index, 1);
      saveToDisk();
      return removed[0];
    }
    return null;
  },

  // Direct expose for controllers to check lists or raw references
  collections
};

module.exports = mockDB;
