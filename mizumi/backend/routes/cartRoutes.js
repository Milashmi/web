const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { verifyToken, isCustomer } = require('../middlewares/auth');

router.post('/', verifyToken, isCustomer, cartController.addToCart);
router.put('/:id', verifyToken, isCustomer, cartController.updateCartItem);
router.delete('/:id', verifyToken, isCustomer, cartController.removeCartItem);
router.get('/', verifyToken, isCustomer, cartController.viewCart);

module.exports = router; 