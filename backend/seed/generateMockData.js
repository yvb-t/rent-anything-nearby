const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function generateId() {
  return crypto.randomBytes(12).toString('hex');
}

const users = [
  {
    _id: generateId(),
    fullName: "Arjun Kumar",
    email: "arjun@example.com",
    phone: "9876543210",
    roles: ["Customer", "Renter"],
    profilePhoto: "https://api.dicebear.com/7.x/bottts/svg?seed=Arjun",
    isVerified: true,
    kycStatus: "Approved",
    trustScore: 920,
    walletBalance: 4500,
    escrowBalance: 0,
    createdAt: new Date("2025-01-10"),
    deviceBanned: false
  },
  {
    _id: generateId(),
    fullName: "Priya Sharma",
    email: "priya@example.com",
    phone: "9123456789",
    roles: ["Customer", "Renter"],
    profilePhoto: "https://api.dicebear.com/7.x/bottts/svg?seed=Priya",
    isVerified: true,
    kycStatus: "Approved",
    trustScore: 880,
    walletBalance: 2000,
    escrowBalance: 0,
    createdAt: new Date("2025-02-15"),
    deviceBanned: false
  },
  {
    _id: generateId(),
    fullName: "Vikram Singh",
    email: "vikram@example.com",
    phone: "9000000001",
    roles: ["Customer", "Renter"],
    profilePhoto: "https://api.dicebear.com/7.x/bottts/svg?seed=Vikram",
    isVerified: true,
    kycStatus: "Approved",
    trustScore: 950,
    walletBalance: 12000,
    escrowBalance: 0,
    createdAt: new Date("2024-11-01"),
    deviceBanned: false
  },
  {
    _id: generateId(),
    fullName: "Kavya Reddy",
    email: "kavya@example.com",
    phone: "9000000002",
    roles: ["Customer", "Renter"],
    profilePhoto: "https://api.dicebear.com/7.x/bottts/svg?seed=Kavya",
    isVerified: true,
    kycStatus: "Approved",
    trustScore: 910,
    walletBalance: 8000,
    escrowBalance: 0,
    createdAt: new Date("2024-12-05"),
    deviceBanned: false
  },
  {
    _id: generateId(),
    fullName: "Sanjay Gupta",
    email: "sanjay@example.com",
    phone: "9000000003",
    roles: ["Customer", "Renter"],
    profilePhoto: "https://api.dicebear.com/7.x/bottts/svg?seed=Sanjay",
    isVerified: true,
    kycStatus: "Approved",
    trustScore: 860,
    walletBalance: 1500,
    escrowBalance: 0,
    createdAt: new Date("2025-03-20"),
    deviceBanned: false
  }
];

const locations = [
  { address: "Palazzo Apartments, Adyar, Chennai, Tamil Nadu", lat: 13.0067, lng: 80.2578 },
  { address: "Eldams Road, Alwarpet, Chennai, Tamil Nadu", lat: 13.0333, lng: 80.2500 },
  { address: "Besant Nagar Beach, Chennai, Tamil Nadu", lat: 13.0003, lng: 80.2684 },
  { address: "IIT Madras Campus, Guindy, Chennai, Tamil Nadu", lat: 12.9915, lng: 80.2336 },
  { address: "Tidel Park, Tharamani, Chennai, Tamil Nadu", lat: 12.9894, lng: 80.2483 },
  { address: "Anna Nagar Tower, Chennai, Tamil Nadu", lat: 13.0850, lng: 80.2101 },
  { address: "Nungambakkam High Road, Chennai, Tamil Nadu", lat: 13.0604, lng: 80.2496 },
  { address: "OMR IT Expressway, Sholinganallur, Chennai", lat: 12.9010, lng: 80.2279 },
  { address: "Velachery Main Road, Chennai, Tamil Nadu", lat: 12.9754, lng: 80.2206 },
  { address: "ECR Toll Plaza, Akkarai, Chennai", lat: 12.8790, lng: 80.2458 }
];

const productsTemplate = {
  "Electronics": [
    { title: "MacBook Pro M2", description: "Apple MacBook Pro M2 with 16GB RAM and 512GB SSD. Perfect condition.", h: 120, d: 1200, dep: 10000, imgs: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80"] },
    { title: "Dell XPS 13 Laptop", description: "Sleek and powerful Dell XPS 13. Ideal for programming and office work.", h: 90, d: 900, dep: 7000, imgs: ["https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80"] },
    { title: "iPad Pro 12.9\"", description: "iPad Pro 12.9-inch with Apple Pencil 2. Great for digital art and notes.", h: 70, d: 700, dep: 5000, imgs: ["https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80"] },
    { title: "Samsung Galaxy Tab S9", description: "Flagship Android tablet with S-Pen included. Pristine condition.", h: 60, d: 600, dep: 4500, imgs: ["https://images.unsplash.com/photo-1589739900266-43b2843f4c12?auto=format&fit=crop&w=600&q=80"] },
    { title: "MacBook Air M1", description: "Super light MacBook Air M1, 8GB RAM, 256GB SSD. Long battery life.", h: 80, d: 800, dep: 6000, imgs: ["https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80"] }
  ],
  "Gaming": [
    { title: "PlayStation 5", description: "Sony PS5 with 2 DualSense controllers. Lots of pre-installed games.", h: 100, d: 850, dep: 6000, imgs: ["https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80"] },
    { title: "Xbox Series X", description: "Microsoft Xbox Series X with Game Pass Ultimate access.", h: 90, d: 800, dep: 5500, imgs: ["https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=600&q=80"] },
    { title: "VR Gaming Kit (Meta Quest 3)", description: "Meta Quest 3 VR Headset. Fully wireless VR experience. Sanitized after every use.", h: 120, d: 1000, dep: 7000, imgs: ["https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=600&q=80"] },
    { title: "Nintendo Switch OLED", description: "Nintendo Switch OLED model with Mario Kart 8 and Smash Bros.", h: 60, d: 500, dep: 4000, imgs: ["https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=600&q=80"] },
    { title: "Logitech G923 Racing Wheel", description: "Force feedback racing wheel for PS5 and PC. Complete kit.", h: 80, d: 650, dep: 4500, imgs: ["https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80"] }
  ],
  "Camera & Creator Gear": [
    { title: "Canon DSLR Camera (EOS 5D Mark IV)", description: "Professional DSLR camera. Body only. Perfect for weddings and events.", h: 150, d: 1400, dep: 12000, imgs: ["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80"] },
    { title: "Sony A7III Mirrorless Camera", description: "Full-frame mirrorless camera. Excellent low-light performance. Includes 28-70mm lens.", h: 180, d: 1700, dep: 15000, imgs: ["https://images.unsplash.com/photo-1519638831568-d9897f54ed69?auto=format&fit=crop&w=600&q=80"] },
    { title: "DJI Mavic Air 2 Drone", description: "4K Drone with Fly More Combo. Registration required for flying.", h: 250, d: 2500, dep: 20000, imgs: ["https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80"] },
    { title: "GoPro HERO 11 Black", description: "Action camera with 5.3K video. Waterproof and rugged.", h: 60, d: 550, dep: 4000, imgs: ["https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=600&q=80"] },
    { title: "Rode Wireless GO II", description: "Compact wireless microphone system. Dual channel for interviews.", h: 50, d: 400, dep: 3000, imgs: ["https://images.unsplash.com/photo-1590845947698-8924d7409b56?auto=format&fit=crop&w=600&q=80"] }
  ],
  "Event & Party": [
    { title: "JBL PartyBox 310", description: "Massive portable party speaker with lights and 240W sound.", h: 80, d: 700, dep: 4000, imgs: ["https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&w=600&q=80"] },
    { title: "Epson HD Projector", description: "1080p Home Theater Projector. Great for movie nights.", h: 100, d: 900, dep: 5000, imgs: ["https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80"] },
    { title: "Smoke Machine & Lasers", description: "400W fog machine with RGB lasers for house parties.", h: 60, d: 500, dep: 2500, imgs: ["https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80"] },
    { title: "Instax Mini Polaroid Camera", description: "Instant camera for parties. (Film rolls not included).", h: 30, d: 250, dep: 1000, imgs: ["https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80"] },
    { title: "Karaoke Mic System", description: "Dual wireless microphones with receiver. Simply plug into any speaker.", h: 40, d: 350, dep: 1500, imgs: ["https://images.unsplash.com/photo-1516280440502-a2707205db85?auto=format&fit=crop&w=600&q=80"] }
  ],
  "Vehicles": [
    { title: "Decathlon Mountain Bike", description: "Rockrider ST100. Smooth 21-speed gears, great for trails.", h: 60, d: 500, dep: 3000, imgs: ["https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80"] },
    { title: "Ola S1 Pro Electric Scooter", description: "Fast and silent electric scooter. Fully charged delivers 130km range.", h: 120, d: 1100, dep: 8000, imgs: ["https://images.unsplash.com/photo-1504505086580-03fa4a34bba4?auto=format&fit=crop&w=600&q=80"] },
    { title: "Honda Activa 6G", description: "Reliable city scooter. Clean and well maintained.", h: 80, d: 700, dep: 5000, imgs: ["https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80"] },
    { title: "Royal Enfield Classic 350", description: "Iconic cruiser bike. Perfect for ECR road trips.", h: 150, d: 1300, dep: 10000, imgs: ["https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=80"] },
    { title: "Hybrid City Bicycle", description: "Lightweight city commuter bike with basket and lock.", h: 40, d: 300, dep: 2000, imgs: ["https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=600&q=80"] }
  ],
  "Student Essentials": [
    { title: "Casio Scientific Calculator", description: "fx-991EX ClassWiz. Non-programmable, approved for exams.", h: 20, d: 120, dep: 500, imgs: ["https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=600&q=80"] },
    { title: "Anker Mini Projector", description: "Nebula Capsule. Pocket sized, great for dorm rooms.", h: 70, d: 600, dep: 3000, imgs: ["https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=600&q=80"] },
    { title: "Kindle Paperwhite", description: "E-reader for studying and reading without eye strain.", h: 30, d: 200, dep: 2000, imgs: ["https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80"] },
    { title: "Drafting Table & Kit", description: "A2 size drafting board with mini drafter.", h: 25, d: 150, dep: 800, imgs: ["https://images.unsplash.com/photo-1503694978374-8a2fa686963a?auto=format&fit=crop&w=600&q=80"] },
    { title: "Noise Cancelling Headphones (Sony)", description: "WH-1000XM4. Block out dorm noise completely.", h: 50, d: 450, dep: 3500, imgs: ["https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80"] }
  ],
  "Fitness Equipment": [
    { title: "Motorized Treadmill", description: "Foldable treadmill for home workouts. Goes up to 14 km/h.", h: 100, d: 900, dep: 6000, imgs: ["https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80"] },
    { title: "Adjustable Dumbbell Set", description: "Bowflex SelectTech style. 2.5kg to 24kg per dumbbell.", h: 40, d: 250, dep: 1000, imgs: ["https://images.unsplash.com/photo-1586401100295-7a8096fd231a?auto=format&fit=crop&w=600&q=80"] },
    { title: "Spinning Bike", description: "Indoor cycling bike with heavy flywheel.", h: 80, d: 600, dep: 4000, imgs: ["https://images.unsplash.com/photo-1594882645126-14020914d58d?auto=format&fit=crop&w=600&q=80"] },
    { title: "Kettlebell Set (8kg, 16kg, 24kg)", description: "Cast iron kettlebells for functional fitness.", h: 30, d: 200, dep: 1500, imgs: ["https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80"] },
    { title: "Yoga & Resistance Bundle", description: "Includes thick mat, foam roller, and 5 resistance bands.", h: 20, d: 150, dep: 500, imgs: ["https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?auto=format&fit=crop&w=600&q=80"] }
  ],
  "Musical Instruments": [
    { title: "Yamaha Acoustic Guitar", description: "F310 acoustic guitar. Great sound, well tuned. Includes case.", h: 50, d: 400, dep: 2000, imgs: ["https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=600&q=80"] },
    { title: "Casio Keyboard Piano", description: "CT-X700 61-key portable keyboard with stand.", h: 90, d: 800, dep: 5000, imgs: ["https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=600&q=80"] },
    { title: "Fender Electric Guitar", description: "Stratocaster with a small 10W practice amp.", h: 100, d: 850, dep: 6000, imgs: ["https://images.unsplash.com/photo-1514649923863-ceaf75b770ab?auto=format&fit=crop&w=600&q=80"] },
    { title: "Violin 4/4 Size", description: "Beginner/Intermediate violin with bow and rosin.", h: 40, d: 350, dep: 2500, imgs: ["https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?auto=format&fit=crop&w=600&q=80"] },
    { title: "Roland Electronic Drum Kit", description: "TD-1K entry level mesh e-drums. Quiet practicing.", h: 120, d: 1000, dep: 8000, imgs: ["https://images.unsplash.com/photo-1543443374-b63bf033878b?auto=format&fit=crop&w=600&q=80"] }
  ],
  "Home Appliances": [
    { title: "Dyson Vacuum Cleaner", description: "V11 Absolute cordless vacuum. Super powerful.", h: 40, d: 300, dep: 1500, imgs: ["https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80"] },
    { title: "Portable AC (1 Ton)", description: "Standing portable air conditioner. Cools a medium room fast.", h: 120, d: 1000, dep: 7000, imgs: ["https://images.unsplash.com/photo-1623880650962-e64e52ec778f?auto=format&fit=crop&w=600&q=80"] },
    { title: "Karcher Pressure Washer", description: "High pressure washer for cars and patios.", h: 50, d: 400, dep: 2500, imgs: ["https://images.unsplash.com/photo-1585062544814-c10b777a8298?auto=format&fit=crop&w=600&q=80"] },
    { title: "Air Purifier (Philips)", description: "HEPA air purifier for clean indoor air.", h: 30, d: 250, dep: 2000, imgs: ["https://images.unsplash.com/photo-1596775619374-27ce6c09b575?auto=format&fit=crop&w=600&q=80"] },
    { title: "Garment Steamer", description: "Standing garment steamer for quick ironing.", h: 20, d: 150, dep: 1000, imgs: ["https://images.unsplash.com/photo-1620138965935-430c507a2133?auto=format&fit=crop&w=600&q=80"] }
  ],
  "Tools & Equipment": [
    { title: "Bosch Drill Machine", description: "Hammer drill kit with various bits for concrete and wood.", h: 30, d: 250, dep: 1000, imgs: ["https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80"] },
    { title: "Professional Toolkit", description: "150-piece mechanic and DIY toolkit.", h: 50, d: 350, dep: 2000, imgs: ["https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=600&q=80"] },
    { title: "Laser Distance Meter", description: "Digital laser measure up to 50 meters.", h: 20, d: 150, dep: 1500, imgs: ["https://images.unsplash.com/photo-1582298538104-fe2e74c27f59?auto=format&fit=crop&w=600&q=80"] },
    { title: "Angle Grinder", description: "Bosch 4-inch angle grinder for metal and tile cutting.", h: 40, d: 300, dep: 1500, imgs: ["https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=600&q=80"] },
    { title: "Extension Ladder (12 ft)", description: "Aluminum folding A-frame ladder.", h: 30, d: 250, dep: 2500, imgs: ["https://images.unsplash.com/photo-1534080184496-e17ee7b194fb?auto=format&fit=crop&w=600&q=80"] }
  ],
  "Fashion & Luxury": [
    { title: "Designer Wedding Lehenga", description: "Sabyasachi inspired bridal lehenga in red. Dry cleaned after every use.", h: 500, d: 4000, dep: 20000, imgs: ["https://images.unsplash.com/photo-1583391733958-d15ce69c8c19?auto=format&fit=crop&w=600&q=80"] },
    { title: "Men's Tuxedo Suit", description: "Armani tailored black tuxedo. Perfect for weddings and formal events.", h: 200, d: 1500, dep: 8000, imgs: ["https://images.unsplash.com/photo-1594938298596-eb5fd5ceb4b4?auto=format&fit=crop&w=600&q=80"] },
    { title: "Rolex Submariner Watch", description: "Authentic Rolex Submariner. Strict physical verification required before handover.", h: 1000, d: 8000, dep: 100000, imgs: ["https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=600&q=80"] },
    { title: "Winter Trekking Jacket", description: "Columbia insulated winter jacket. Ideal for Himalayan treks.", h: 80, d: 500, dep: 3000, imgs: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"] },
    { title: "Gucci Handbag", description: "Authentic Gucci Marmont shoulder bag.", h: 400, d: 3000, dep: 25000, imgs: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"] }
  ],
  "Travel & Outdoor": [
    { title: "4-Person Camping Tent", description: "Waterproof dome tent. Easy to set up in 10 minutes.", h: 50, d: 400, dep: 2000, imgs: ["https://images.unsplash.com/photo-1504280327382-b333687fb516?auto=format&fit=crop&w=600&q=80"] },
    { title: "Trekking Backpack 60L", description: "Wildcraft rucksack with rain cover.", h: 30, d: 200, dep: 1500, imgs: ["https://images.unsplash.com/photo-1553531384-397c80973a0b?auto=format&fit=crop&w=600&q=80"] },
    { title: "Camping Sleeping Bag", description: "Withstands up to -5 degrees Celsius.", h: 20, d: 150, dep: 1000, imgs: ["https://images.unsplash.com/photo-1580227221087-4fc06f236f04?auto=format&fit=crop&w=600&q=80"] },
    { title: "Portable Gas Stove", description: "Butane gas stove for outdoor cooking (Gas canister not included).", h: 25, d: 150, dep: 800, imgs: ["https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=600&q=80"] },
    { title: "GoPro Hero 10 Kit", description: "With chest mount and floating handle for adventure trips.", h: 70, d: 600, dep: 5000, imgs: ["https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=600&q=80"] }
  ]
};

const products = [];
let idx = 0;
for (const [category, items] of Object.entries(productsTemplate)) {
  for (const item of items) {
    const owner = users[idx % users.length];
    const loc = locations[idx % locations.length];
    
    // Generate some fake ratings
    const numReviews = Math.floor(Math.random() * 20) + 2; // 2 to 21 reviews
    const avgRating = (Math.random() * 1.5 + 3.5).toFixed(1); // 3.5 to 5.0

    products.push({
      _id: generateId(),
      title: item.title,
      description: item.description,
      category: category,
      pricePerHour: item.h,
      pricePerDay: item.d,
      depositAmount: item.dep,
      images: item.imgs,
      conditionScore: Math.floor(Math.random() * 15) + 85, // 85-99
      ownerId: owner._id,
      location: {
        address: loc.address,
        coordinates: { latitude: loc.lat, longitude: loc.lng }
      },
      availability: {
        startDate: new Date("2024-01-01"),
        endDate: new Date("2030-12-31"),
        bookedDates: []
      },
      status: "Approved",
      createdAt: new Date(Date.now() - Math.random() * 10000000000),
      ratingsCount: numReviews,
      averageRating: parseFloat(avgRating),
      isInsured: true
    });
    idx++;
  }
}

// Generate some sample reviews for a few products
const reviews = [];
for (let i = 0; i < 20; i++) {
  const p = products[Math.floor(Math.random() * products.length)];
  const reviewer = users[Math.floor(Math.random() * users.length)];
  if (p.ownerId !== reviewer._id) {
    reviews.push({
      _id: generateId(),
      productId: p._id,
      userId: reviewer._id,
      rating: Math.floor(Math.random() * 2) + 4, // 4 or 5
      comment: "Great experience renting this! The item was exactly as described.",
      createdAt: new Date(Date.now() - Math.random() * 1000000000)
    });
  }
}

const mockData = {
  users,
  products,
  reviews,
  wallets: users.map(u => ({
    userId: u._id,
    availableBalance: u.walletBalance,
    escrowBalance: 0,
    transactions: []
  }))
};

fs.writeFileSync(path.join(__dirname, '../config/sampleData.json'), JSON.stringify(mockData, null, 2));
console.log('Sample data generated successfully at backend/config/sampleData.json');
