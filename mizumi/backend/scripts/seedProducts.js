const path = require('path');
const db = require('../models');

async function seedProducts() {
  await db.sequelize.sync();
  
  // Clear existing products to avoid duplicates
  await db.Product.destroy({ where: {} });
  console.log('Cleared existing products');
  
  const products = [
    {
      name: 'Concealer',
      description: 'High-coverage concealer for flawless skin. Perfect for covering dark circles, blemishes, and imperfections.',
      price: 18.99,
      category: 'Makeup',
      image: 'concealer.png',
      stock: 75,
    },
    {
      name: 'Foundation',
      description: 'Long-lasting foundation for a natural, flawless finish. Available in multiple shades for all skin tones.',
      price: 24.99,
      category: 'Makeup',
      image: 'foundation.png',
      stock: 60,
    },
    {
      name: 'Lipstick',
      description: 'Creamy, long-lasting lipstick in beautiful shades. Provides rich color and comfortable wear.',
      price: 15.99,
      category: 'Makeup',
      image: 'lipstick.png',
      stock: 90,
    },
    {
      name: 'Makeup Brush Set',
      description: 'Professional makeup brush set for flawless application. Includes brushes for foundation, eyeshadow, and contouring.',
      price: 29.99,
      category: 'Tools',
      image: 'makeupbrush.png',
      stock: 45,
    },
    {
      name: 'Hydrating Face Cream',
      description: 'A nourishing cream for daily hydration and smooth skin.',
      price: 19.99,
      category: 'Skincare',
      image: 'hydrating.png',
      stock: 50,
    },
    {
      name: 'Matte Lipstick',
      description: 'Long-lasting matte lipstick for bold, beautiful lips.',
      price: 12.99,
      category: 'Makeup',
      image: 'matte.png',
      stock: 100,
    },
    {
      name: 'Gentle Cleanser',
      description: 'A gentle cleanser suitable for all skin types.',
      price: 14.99,
      category: 'Skincare',
      image: 'cetaphil.png',
      stock: 80,
    },
    {
      name: 'Volumizing Mascara',
      description: 'Mascara that adds volume and length to your lashes.',
      price: 15.99,
      category: 'Makeup',
      image: 'mascara.png',
      stock: 60,
    },
    {
      name: 'Sunscreen SPF 50',
      description: 'Lightweight sunscreen for daily sun protection.',
      price: 17.99,
      category: 'Skincare',
      image: 'fix.png',
      stock: 70,
    },
  ];
  
  await db.Product.bulkCreate(products);
  console.log('Seeded 9 products successfully!');
  process.exit();
}

seedProducts(); 