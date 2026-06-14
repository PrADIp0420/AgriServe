const mongoose = require('mongoose');

const transportSchema = new mongoose.Schema({
  vehicleType: { type: String, required: true },
  vehicleName: { type: String, required: true },
  driver: { type: String, required: true },
  capacity: { type: String, required: true },
  origin: { type: String, required: true },
  destination: { type: String, required: true },
  distance: { type: String },
  duration: { type: String },
  price: { type: Number, required: true },
  available: { type: Boolean, default: true },
  date: { type: Date },
  tag: { type: String, default: 'Available' },
  tagType: { type: String, default: 'teal' },
  phone: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Transport', transportSchema);
