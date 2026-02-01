const express = require('express');
const { 
  createBooking, 
  getMyBookings, 
  updateBooking,
  getAllBookings,
  updateBookingStatus
} = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

// Client routes
router.route('/').post(protect, createBooking);
router.route('/my').get(protect, getMyBookings);
router.route('/:id').put(protect, updateBooking);

// Admin routes
router.route('/admin').get(protect, admin, getAllBookings);
router.route('/admin/:id/status').patch(protect, admin, updateBookingStatus);

module.exports = router;
