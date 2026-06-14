const router = require('express').Router();
const Booking = require('../models/Booking');
const auth = require('../middleware/auth');

// GET user bookings
router.get('/', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('provider', 'name company avatar')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE booking
router.post('/', auth, async (req, res) => {
  try {
    const { serviceTitle, serviceSubtitle, category, date, timeSlot, amount, paymentMethod, provider, location, notes } = req.body;
    if (!serviceTitle || !category || !date || !timeSlot || !amount)
      return res.status(400).json({ message: 'Missing required fields' });
    const booking = await Booking.create({
      user: req.user.id, serviceTitle, serviceSubtitle, category,
      date: new Date(date), timeSlot, amount, paymentMethod: paymentMethod || 'upi',
      provider, location, notes, status: 'confirmed', paymentStatus: 'paid'
    });
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CANCEL booking
router.patch('/:id/cancel', auth, async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user.id });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    booking.status = 'cancelled';
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE booking
router.delete('/:id', auth, async (req, res) => {
  try {
    await Booking.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ message: 'Booking deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
