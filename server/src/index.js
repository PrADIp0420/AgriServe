const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ─── MIDDLEWARE ──────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_URL || ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ─── ROUTES ─────────────────────────────────────
app.use('/api/auth', require('./routes/auth'));
app.use('/api/providers', require('./routes/providers'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/transport', require('./routes/transport'));
app.use('/api/services', require('./routes/services'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'AgriServe API running',
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    time: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => res.status(404).json({ message: `Route ${req.method} ${req.url} not found` }));

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({ message: 'Internal server error' });
});

// ─── START ───────────────────────────────────────
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/agriserve';

mongoose
  .connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  .then(async () => {
    console.log('✅ MongoDB connected:', MONGO_URI.split('@').pop() || MONGO_URI);
    const { seedDatabase } = require('./middleware/seed');
    await seedDatabase();
    app.listen(PORT, () => console.log(`🚀 AgriServe API → http://localhost:${PORT}/api/health`));
  })
  .catch((err) => {
    console.error('❌ MongoDB failed:', err.message);
    console.log('⚠️  Check your MONGO_URI in server/.env');
    console.log('   Free DB: https://www.mongodb.com/cloud/atlas/register');
    process.exit(1);
  });
