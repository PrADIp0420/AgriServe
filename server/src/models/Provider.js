const mongoose = require('mongoose');

const providerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  company: { type: String, required: true },
  category: { type: String, enum: ['machinery', 'manpower', 'well', 'transport'], required: true },
  location: { type: String, required: true },
  district: { type: String, default: 'Ahmednagar' },
  distance: { type: String, default: '5 km' },
  rating: { type: Number, default: 4.0, min: 1, max: 5 },
  reviewCount: { type: Number, default: 0 },
  tags: [String],
  price: { type: Number, required: true },
  priceUnit: { type: String, default: 'hour' },
  available: { type: Boolean, default: true },
  avatar: { type: String, default: 'SP' },
  phone: { type: String },
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Provider', providerSchema);
