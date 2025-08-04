const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, isAdmin } = require('../middlewares/auth');

router.get('/users', verifyToken, isAdmin, adminController.allUsers);
router.get('/payments', verifyToken, isAdmin, adminController.allPayments);

module.exports = router; 