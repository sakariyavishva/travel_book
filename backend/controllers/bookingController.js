const Booking = require('../models/Booking');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  const { packageId, packageName, name, email, travelDate, persons, totalPrice, services } = req.body;

  const booking = new Booking({
    userId: req.user._id,
    packageId,
    packageName,
    name,
    email,
    travelDate,
    persons,
    totalPrice,
    services,
    status: 'requested'
  });

  const createdBooking = await booking.save();
  res.status(201).json(createdBooking);
};

// @desc    Get user bookings
// @route   GET /api/bookings/my
// @access  Private
const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ userId: req.user._id });
  res.json(bookings);
};

// @desc    Update booking (Client only, requested status only)
// @route   PUT /api/bookings/:id
// @access  Private
const updateBooking = async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (booking) {
    if (booking.userId.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to update this booking');
    }

    if (booking.status !== 'requested') {
      res.status(400);
      throw new Error('Can only edit bookings with "requested" status');
    }

    booking.name = req.body.name || booking.name;
    booking.email = req.body.email || booking.email;
    booking.travelDate = req.body.travelDate || booking.travelDate;
    booking.persons = req.body.persons || booking.persons;
    booking.totalPrice = req.body.totalPrice || booking.totalPrice;
    booking.services = req.body.services || booking.services;

    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } else {
    res.status(404);
    throw new Error('Booking not found');
  }
};

// @desc    Get all bookings (Admin)
// @route   GET /api/admin/bookings
// @access  Private/Admin
const getAllBookings = async (req, res) => {
  const bookings = await Booking.find({}).populate('userId', 'name email');
  res.json(bookings);
};

// @desc    Update booking status (Admin only)
// @route   PATCH /api/admin/bookings/:id/status
// @access  Private/Admin
const updateBookingStatus = async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (booking) {
    const { status } = req.body;
    if (!['confirmed', 'cancelled'].includes(status)) {
      res.status(400);
      throw new Error('Admin can only confirm or cancel bookings');
    }

    booking.status = status;
    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } else {
    res.status(404);
    throw new Error('Booking not found');
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  updateBooking,
  getAllBookings,
  updateBookingStatus
};
