const jwt = require('jsonwebtoken');
const config = require('../config/config');
const db = require('../models');

const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided.' });
  jwt.verify(token, config.jwtSecret, (err, decoded) => {
    if (err) return res.status(403).json({ message: 'Failed to authenticate token.' });
    req.userId = decoded.id;
    req.userRole = decoded.role;
    next();
  });
};

const isAdmin = (req, res, next) => {
  if (req.userRole !== 'admin') return res.status(403).json({ message: 'Admin access required.' });
  next();
};

const isCustomer = (req, res, next) => {
  if (req.userRole !== 'customer') return res.status(403).json({ message: 'Customer access required.' });
  next();
};

module.exports = { verifyToken, isAdmin, isCustomer }; 