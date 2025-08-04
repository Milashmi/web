const db = require('../models');
const Product = db.Product;
const { Op } = require('sequelize');

exports.addProduct = async (req, res) => {
  try {
    console.log('Add product request:', req.body);
    console.log('Image file:', req.file);
    
    const { name, description, price, category, stock } = req.body;
    const image = req.file ? req.file.filename : null;
    
    const product = await Product.create({ 
      name, 
      description, 
      price: parseFloat(price), 
      category, 
      image, 
      stock: parseInt(stock) 
    });
    
    console.log('Product created successfully:', product.id);
    res.status(201).json({ message: 'Product added successfully.', product });
  } catch (err) {
    console.error('Error in addProduct:', err);
    res.status(500).json({ message: 'Failed to add product.', error: err.message });
  }
};

exports.editProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, stock } = req.body;
    const image = req.file ? req.file.filename : undefined;
    
    console.log('Edit product request:', id, req.body);
    
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    
    await product.update({ 
      name, 
      description, 
      price: parseFloat(price), 
      category, 
      stock: parseInt(stock), 
      ...(image && { image }) 
    });
    
    console.log('Product updated successfully:', id);
    res.json({ message: 'Product updated successfully.', product });
  } catch (err) {
    console.error('Error in editProduct:', err);
    res.status(500).json({ message: 'Failed to update product.', error: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    console.log('Delete product request:', id);
    
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    
    await product.destroy();
    console.log('Product deleted successfully:', id);
    res.json({ message: 'Product deleted successfully.' });
  } catch (err) {
    console.error('Error in deleteProduct:', err);
    res.status(500).json({ message: 'Failed to delete product.', error: err.message });
  }
};

exports.listProducts = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', category = '' } = req.query;
    console.log('List products request:', { page, limit, search, category });
    
    const where = {};
    if (search) where.name = { [Op.like]: `%${search}%` };
    if (category) where.category = category;
    
    const { count, rows } = await Product.findAndCountAll({
      where,
      offset: (page - 1) * limit,
      limit: parseInt(limit),
      order: [['createdAt', 'DESC']],
    });
    
    console.log('Products found:', count);
    res.json({ products: rows, total: count, page: parseInt(page), totalPages: Math.ceil(count / limit) });
  } catch (err) {
    console.error('Error in listProducts:', err);
    res.status(500).json({ message: 'Failed to fetch products.', error: err.message });
  }
}; 