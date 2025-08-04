const db = require('../models');
const User = db.User;
const Payment = db.Payment;
const Order = db.Order;

// ✅ GET /api/admin/users
const allUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] }
    });
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users.', error: err.message });
  }
};

// ✅ GET /api/admin/payments
const allPayments = async (req, res) => {
  try {
    const payments = await Payment.findAll({
      include: [{ model: Order }]
    });
    res.json({ payments });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch payments.', error: err.message });
  }
};

// ✅ Export the handlers
module.exports = {
  allUsers,
  allPayments
};
