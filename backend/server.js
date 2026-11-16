const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');

// Load configurations
dotenv.config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const kycRoutes = require('./routes/kycRoutes');
const productRoutes = require('./routes/productRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const chatRoutes = require('./routes/chatRoutes');
const adminRoutes = require('./routes/adminRoutes');
const walletRoutes = require('./routes/walletRoutes');
const advancedRoutes = require('./routes/advancedRoutes');
const dbWrapper = require('./config/dbWrapper');

const app = express();
const server = http.createServer(app);

// Configure Socket.IO
const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Port allocation
const PORT = process.env.PORT || 5000;

// Apply Midleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Simple Rate Limiting Simulation
const ipRateStore = {};
app.use((req, res, next) => {
  const ip = req.ip || '127.0.0.1';
  const now = Date.now();
  
  if (!ipRateStore[ip]) {
    ipRateStore[ip] = [];
  }
  
  // Clean old timestamps (older than 1 minute)
  ipRateStore[ip] = ipRateStore[ip].filter(time => now - time < 60000);
  
  if (ipRateStore[ip].length >= 100) { // Limit to 100 requests per minute
    return res.status(429).json({ message: 'Rate Limit Exceeded: Too many requests. Please slow down.' });
  }
  
  ipRateStore[ip].push(now);
  next();
});

// Audit Logging Middleware - Records ALL operations
app.use((req, res, next) => {
  // Only log API routes, not static assets if any
  if (req.originalUrl.startsWith('/api/') && req.originalUrl !== '/api/health') {
    res.on('finish', () => {
      // Create an activity log after the request finishes
      dbWrapper.create('ActivityLog', {
        userId: req.user ? req.user._id : "guest",
        action: `${req.method} ${req.originalUrl}`,
        details: `Status: ${res.statusCode} | Body: ${JSON.stringify(req.body).substring(0, 100)}`,
        ipAddress: req.ip || '127.0.0.1',
        userAgent: req.get('user-agent') || 'Unknown',
        severity: res.statusCode >= 400 ? 'Warning' : 'Info'
      }).catch(err => console.error("Audit log failed:", err));
    });
  }
  next();
});

// Health Checks
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'Healthy',
    timestamp: new Date(),
    databaseMode: global.mongooseConnected ? 'MongoDB Server' : 'In-Memory Secure Database',
    uptime: process.uptime()
  });
});

// Configure API Endpoints
app.use('/api/auth', authRoutes);
app.use('/api/kyc', kycRoutes);
app.use('/api/products', productRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/advanced', advancedRoutes);

// Socket.IO Communication Flow
io.on('connection', (socket) => {
  console.log(`Socket Client Connected: ${socket.id}`);

  // Join designated Chat Room
  socket.on('joinRoom', ({ roomId }) => {
    socket.join(roomId);
    console.log(`Socket client joined room: ${roomId}`);
  });

  // Handle message transmissions
  socket.on('sendMessage', async ({ roomId, message }) => {
    // Broadcast to the other room participants
    socket.to(roomId).emit('messageReceived', message);
  });

  socket.on('disconnect', () => {
    console.log(`Socket Client Disconnected: ${socket.id}`);
  });
});

// Connect to DB and Start Listening
const startServer = async () => {
  await connectDB();
  
  server.listen(PORT, () => {
    console.log(`============================================================`);
    console.log(`Rent Anything Nearby - P2P Rental Marketplace API running!`);
    console.log(`Server URL: http://localhost:${PORT}`);
    console.log(`API Health: http://localhost:${PORT}/api/health`);
    console.log(`Active Database Mode: ${global.mongooseConnected ? 'MongoDB Production' : 'Local Verification Sandbox'}`);
    console.log(`============================================================`);
  });
};

startServer();
