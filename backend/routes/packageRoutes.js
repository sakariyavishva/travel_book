const express = require('express');
const { getPackages, getPackageById, createPackage, deletePackage } = require('../controllers/packageController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').get(getPackages).post(protect, admin, createPackage);
router.route('/:id').get(getPackageById).delete(protect, admin, deletePackage);

module.exports = router;
