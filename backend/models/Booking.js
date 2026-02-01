const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  packageId: { type: mongoose.Schema.Types.ObjectId, ref: 'TravelPackage', required: true },
  packageName: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  travelDate: { type: Date, required: true },
  persons: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  services: {
    hotel: { type: Boolean, default: false },
    cab: { type: Boolean, default: false },
    guide: { type: Boolean, default: false }
  },
  status: { 
    type: String, 
    enum: ['requested', 'confirmed', 'cancelled'], 
    default: 'requested' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
