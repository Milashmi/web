const db = require('../models');
const Order = db.Order;
const CartItem = db.CartItem;
const Product = db.Product;
const Payment = db.Payment;

exports.placeOrder = async (req, res) => {
  try {
    console.log('Place order request:', req.body);
    console.log('User ID:', req.userId);
    
    const userId = req.userId;
    const { paymentMethod, deliveryAddress, referenceNumber } = req.body;
    const { fullName, phone, address, city, postalCode } = deliveryAddress || {};
    
    const cartItems = await CartItem.findAll({ where: { userId }, include: [Product] });
    console.log('Cart items found:', cartItems.length);
    
    if (!cartItems.length) return res.status(400).json({ message: 'Cart is empty.' });
    
    let totalAmount = 0;
    cartItems.forEach(item => {
      totalAmount += item.quantity * item.Product.price;
    });
    
    console.log('Total amount:', totalAmount);
    
    const order = await Order.create({
      userId,
      status: 'Pending',
      totalAmount,
      paymentMethod,
      fullName,
      phone,
      address,
      city,
      postalCode
    });
    
    console.log('Order created:', order.id);
    
    // Add products to order (OrderProducts join table)
    await order.setProducts(cartItems.map(item => item.productId));
    
    // Create payment record
    const payment = await Payment.create({
      orderId: order.id,
      userId: userId, // Add userId to payment
      amount: totalAmount,
      method: paymentMethod,
      status: paymentMethod === 'COD' ? 'Pending' : (paymentMethod === 'eSewa' ? 'Pending' : 'Paid'),
      referenceNumber: paymentMethod === 'eSewa' ? referenceNumber : null
    });
    
    console.log('Payment created:', payment.id);
    
    // Dummy online payment logic - only for Online payments, not eSewa
    if (paymentMethod === 'Online') {
      payment.status = 'Paid';
      await payment.save();
      order.status = 'Paid';
      await order.save();
    }
    
    // Clear cart
    await CartItem.destroy({ where: { userId } });
    
    res.status(201).json({ message: 'Order placed successfully.', order, payment });
  } catch (err) {
    console.error('Error in placeOrder:', err);
    res.status(500).json({ message: 'Failed to place order.', error: err.message });
  }
};

exports.orderHistory = async (req, res) => {
  try {
    console.log('Order history request for user:', req.userId);
    
    const userId = req.userId;
    const orders = await Order.findAll({
      where: { userId },
      include: [Payment, { model: Product }],
      order: [['createdAt', 'DESC']],
    });
    
    console.log('Orders found:', orders.length);
    res.json({ orders });
  } catch (err) {
    console.error('Error in orderHistory:', err);
    res.status(500).json({ message: 'Failed to fetch order history.', error: err.message });
  }
};

// Admin: view all orders
exports.allOrders = async (req, res) => {
  try {
    console.log('All orders request from admin');
    
    const orders = await Order.findAll({
      include: [Payment, { model: Product }, { model: db.User }],
      order: [['createdAt', 'DESC']],
    });
    
    console.log('All orders found:', orders.length);
    res.json({ orders });
  } catch (err) {
    console.error('Error in allOrders:', err);
    res.status(500).json({ message: 'Failed to fetch orders.', error: err.message });
  }
};

// Admin: update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    console.log('Update order status:', id, status);
    
    const order = await Order.findByPk(id);
    if (!order) return res.status(404).json({ message: 'Order not found.' });
    
    order.status = status;
    await order.save();
    
    res.json({ message: 'Order status updated.', order });
  } catch (err) {
    console.error('Error in updateOrderStatus:', err);
    res.status(500).json({ message: 'Failed to update order status.', error: err.message });
  }
};

// Admin: verify eSewa payment by reference number
exports.verifyEsewaPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const { adminReferenceNumber } = req.body;
    
    console.log('Verify eSewa payment:', paymentId, adminReferenceNumber);
    
    const payment = await Payment.findByPk(paymentId, {
      include: [{ model: Order }]
    });
    
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found.' });
    }
    
    if (payment.method !== 'eSewa') {
      return res.status(400).json({ message: 'This payment is not an eSewa payment.' });
    }
    
    if (payment.status === 'Paid') {
      return res.status(400).json({ message: 'Payment is already marked as paid.' });
    }
    
    // Check if admin reference matches user reference
    if (payment.referenceNumber !== adminReferenceNumber) {
      return res.status(400).json({ 
        message: 'Reference number does not match. Please verify the reference number.',
        userReference: payment.referenceNumber
      });
    }
    
    // Mark payment as paid
    payment.status = 'Paid';
    await payment.save();
    
    // Update order status
    if (payment.Order) {
      payment.Order.status = 'Paid';
      await payment.Order.save();
    }
    
    console.log('eSewa payment verified and marked as paid:', paymentId);
    
    res.json({ 
      message: 'eSewa payment verified and marked as paid successfully.',
      payment,
      order: payment.Order
    });
    
  } catch (err) {
    console.error('Error in verifyEsewaPayment:', err);
    res.status(500).json({ message: 'Failed to verify payment.', error: err.message });
  }
}; 