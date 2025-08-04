const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { verifyToken, isCustomer, isAdmin } = require('../middlewares/auth');

// Customer routes
router.post('/', verifyToken, isCustomer, orderController.placeOrder);
router.get('/history', verifyToken, isCustomer, orderController.orderHistory);

// Admin routes
router.get('/all', verifyToken, isAdmin, orderController.allOrders);
router.put('/:id/status', verifyToken, isAdmin, orderController.updateOrderStatus);
router.post('/payments/:paymentId/verify-esewa', verifyToken, isAdmin, orderController.verifyEsewaPayment);

module.exports = router; 