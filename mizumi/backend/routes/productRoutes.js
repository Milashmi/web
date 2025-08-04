const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const productController = require('../controllers/productController');
const { verifyToken, isAdmin } = require('../middlewares/auth');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  },
});
const upload = multer({ storage });

// Admin routes
router.post('/', verifyToken, isAdmin, upload.single('image'), productController.addProduct);
router.put('/:id', verifyToken, isAdmin, upload.single('image'), productController.editProduct);
router.delete('/:id', verifyToken, isAdmin, productController.deleteProduct);

// Public route
router.get('/', productController.listProducts);

module.exports = router; 