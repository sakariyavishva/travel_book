const TravelPackage = require('../models/TravelPackage');

// @desc    Fetch all packages
// @route   GET /api/packages
// @access  Public
const getPackages = async (req, res) => {
  const packages = await TravelPackage.find({});
  res.json(packages);
};

// @desc    Fetch single package
// @route   GET /api/packages/:id
// @access  Public
const getPackageById = async (req, res) => {
  const travelPackage = await TravelPackage.findById(req.params.id);

  if (travelPackage) {
    res.json(travelPackage);
  } else {
    res.status(404);
    throw new Error('Package not found');
  }
};

// @desc    Create a package (for dev purposes/admin)
// @route   POST /api/packages
// @access  Private/Admin
const createPackage = async (req, res) => {
  const { title, description, price, image, highlights } = req.body;
  const travelPackage = new TravelPackage({ title, description, price, image, highlights });
  const createdPackage = await travelPackage.save();
  res.status(201).json(createdPackage);
};

// @desc    Delete a package
// @route   DELETE /api/packages/:id
// @access  Private/Admin
const deletePackage = async (req, res) => {
  const travelPackage = await TravelPackage.findById(req.params.id);

  if (travelPackage) {
    await TravelPackage.deleteOne({ _id: req.params.id });
    res.json({ message: 'Package removed' });
  } else {
    res.status(404);
    throw new Error('Package not found');
  }
};

module.exports = { getPackages, getPackageById, createPackage, deletePackage };
