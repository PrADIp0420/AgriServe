const router = require('express').Router();
const Provider = require('../models/Provider');
const Booking = require('../models/Booking');
const auth = require('../middleware/auth');

// Dashboard stats
router.get('/stats', auth, async (req, res) => {
  try {
    const [totalBookings, activeBookings, providers] = await Promise.all([
      Booking.countDocuments({ user: req.user.id }),
      Booking.countDocuments({ user: req.user.id, status: { $in: ['confirmed', 'active'] } }),
      Provider.countDocuments({ available: true }),
    ]);
    const amountAgg = await Booking.aggregate([
      { $match: { user: req.user.id, paymentStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const totalSpent = amountAgg[0]?.total || 0;
    res.json({ totalBookings, activeBookings, providers, totalSpent });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// AI tips (static smart responses)
router.get('/ai-tips', (req, res) => {
  const tips = [
    { id: 1, type: 'harvest', icon: '🌾', title: 'Harvest window: Jun 12–18', body: 'AI predicts optimal harvest based on weather. Book a harvester now — 3 available.', action: 'Book Harvester', category: 'machinery' },
    { id: 2, type: 'weather', icon: '🌤️', title: 'Spray before Jun 10', body: 'Dry weather until Jun 10 is ideal for pesticide spraying. Low humidity expected.', action: 'Book Sprayer', category: 'machinery' },
    { id: 3, type: 'labour', icon: '👨‍🌾', title: 'Labour demand rising', body: 'Peak Kharif season — labour rates will increase 20% after Jun 15. Book early.', action: 'Hire Workers', category: 'manpower' },
  ];
  res.json(tips);
});

// AI chat endpoint
router.post('/ai-chat', auth, (req, res) => {
  const { message } = req.body;
  const msg = message?.toLowerCase() || '';
  let reply = '';

  if (msg.includes('harvest') || msg.includes('कापणी')) {
    reply = '🌾 Based on current weather, your optimal harvest window is **June 12–18**. Wheat moisture should be 12–14%. Book a harvester by June 10 to secure slot.';
  } else if (msg.includes('harvester') || msg.includes('machinery') || msg.includes('tractor')) {
    reply = '🚜 Found 3 harvesters near Kopargaon:\n1. **Parvej Shaikh** (4.2 km, ⭐4.3) — ₹1,200/hr — Available Jun 12–15\n2. **Ramesh Patil** (7.1 km, ⭐4.8) — ₹900/hr — Available Jun 13–18\n3. **Mane Tractors** (1.5 km, ⭐4.5) — ₹800/hr — Available Jun 12–20\nShall I book one for you?';
  } else if (msg.includes('labour') || msg.includes('worker') || msg.includes('manpower') || msg.includes('मजूर')) {
    reply = '👨‍🌾 Current labour rates in Ahmednagar:\n• General farm labour: ₹280–350/day\n• Skilled operator: ₹500–700/day\n• Harvesting specialist: ₹400–500/day\nDemand is high — booking 1 week ahead is recommended.';
  } else if (msg.includes('weather') || msg.includes('rain') || msg.includes('हवामान')) {
    reply = '🌤️ Weather forecast for Kopargaon:\n• Today: 34°C Sunny\n• Tomorrow: 32°C, 20% rain chance\n• Jun 8–10: Great for spraying\n• Jun 12+: Dry spell — ideal for harvest\nRecommend scheduling irrigation today.';
  } else if (msg.includes('transport') || msg.includes('vehicle') || msg.includes('truck')) {
    reply = '🚛 Transport options available:\n• Tata Ace to Pune APMC — ₹3,200 (148 km, 3.5 hrs)\n• Mahindra Bolero local delivery — ₹850\n• Mini Truck to Shirdi Market — ₹1,500\nAI route optimizer finds cheapest & fastest route automatically.';
  } else if (msg.includes('price') || msg.includes('cost') || msg.includes('rate') || msg.includes('किंमत')) {
    reply = '💰 Current AgriServe market rates:\n• Harvester: ₹800–1,200/hr\n• Tractor: ₹600–900/hr\n• Sprayer: ₹400–700/hr\n• Labour: ₹280–500/day\n• Transport: ₹6–22/km based on vehicle\nAll prices include AgriServe verified guarantee.';
  } else if (msg.includes('book') || msg.includes('appointment')) {
    reply = '📋 To book a service: Go to **Services** tab → Choose category → Select provider → Pick time slot → Pay via UPI/Card. Booking confirmed instantly with SMS confirmation!';
  } else {
    reply = '🌱 Namaste! I can help you with:\n• Finding & booking machinery (harvesters, tractors, sprayers)\n• Hiring skilled farm workers\n• Optimizing transport routes\n• Crop advisory & harvest timing\n• Weather forecasts for your farm\n\nWhat do you need help with today?';
  }

  res.json({ reply, timestamp: new Date() });
});

module.exports = router;
