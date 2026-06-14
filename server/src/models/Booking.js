const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  provider: { type: mongoose.Schema.Types.ObjectId, ref: 'Provider' },
  serviceTitle: { type: String, required: true },
  serviceSubtitle: { type: String },
  category: { type: String, enum: ['machinery', 'manpower', 'transport', 'well'], required: true },
  date: { type: Date, required: true },
  timeSlot: { type: String, required: true },
  amount: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['upi', 'card', 'netbanking', 'cash'], default: 'upi' },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'refunded'], default: 'paid' },
  status: { type: String, enum: ['pending', 'confirmed', 'active', 'completed', 'cancelled'], default: 'confirmed' },
  location: { type: String },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
