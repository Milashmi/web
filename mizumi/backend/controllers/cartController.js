const db = require('../models');
const CartItem = db.CartItem;
const Product = db.Product;

exports.addToCart = async (req, res) => {
  try {
    console.log('Add to cart request:', req.body);
    console.log('User ID:', req.userId);
    
    const { productId, quantity } = req.body;
    const userId = req.userId;
    
    let cartItem = await CartItem.findOne({ where: { userId, productId } });
    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      cartItem = await CartItem.create({ userId, productId, quantity });
    }
    
    console.log('Cart item added/updated:', cartItem.id);
    res.json({ message: 'Product added to cart.', cartItem });
  } catch (err) {
    console.error('Error in addToCart:', err);
    res.status(500).json({ message: 'Failed to add to cart.', error: err.message });
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    console.log('Update cart item request:', req.params, req.body);
    
    const { id } = req.params;
    const { quantity } = req.body;
    const userId = req.userId;
    
    const cartItem = await CartItem.findOne({ where: { id, userId } });
    if (!cartItem) return res.status(404).json({ message: 'Cart item not found.' });
    
    cartItem.quantity = quantity;
    await cartItem.save();
    
    console.log('Cart item updated:', cartItem.id);
    res.json({ message: 'Cart item updated.', cartItem });
  } catch (err) {
    console.error('Error in updateCartItem:', err);
    res.status(500).json({ message: 'Failed to update cart item.', error: err.message });
  }
};

exports.removeCartItem = async (req, res) => {
  try {
    console.log('Remove cart item request:', req.params);
    
    const { id } = req.params;
    const userId = req.userId;
    
    const cartItem = await CartItem.findOne({ where: { id, userId } });
    if (!cartItem) return res.status(404).json({ message: 'Cart item not found.' });
    
    await cartItem.destroy();
    console.log('Cart item removed:', id);
    res.json({ message: 'Cart item removed.' });
  } catch (err) {
    console.error('Error in removeCartItem:', err);
    res.status(500).json({ message: 'Failed to remove cart item.', error: err.message });
  }
};

exports.viewCart = async (req, res) => {
  try {
    console.log('View cart request for user:', req.userId);
    
    const userId = req.userId;
    const cartItems = await CartItem.findAll({
      where: { userId },
      include: [{ model: Product }],
    });
    
    console.log('Cart items found:', cartItems.length);
    res.json({ cart: cartItems });
  } catch (err) {
    console.error('Error in viewCart:', err);
    res.status(500).json({ message: 'Failed to fetch cart.', error: err.message });
  }
}; 