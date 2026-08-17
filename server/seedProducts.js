require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');

const products = [
  {
    name: 'Wireless Mouse', price: 799, category: 'Electronics', stock: 12,
    imageUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80',
    description: 'Comfortable wireless mouse for work, study, and everyday browsing.'
  },
  {
    name: 'Mechanical Keyboard', price: 2499, category: 'Electronics', stock: 0,
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    description: 'Compact mechanical keyboard with responsive tactile keys.'
  },
  {
    name: 'Noise Cancelling Headphones', price: 3499, category: 'Electronics', stock: 8,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    description: 'Over-ear headphones with soft cushions and immersive sound.'
  },
  {
    name: 'Minimalist Desk Lamp', price: 1199, category: 'Accessories', stock: 15,
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    description: 'A modern LED lamp that brings warm light to your workspace.'
  },
  {
    name: 'Everyday Cotton T-Shirt', price: 699, category: 'Clothing', stock: 22,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
    description: 'A soft and breathable cotton t-shirt for daily wear.'
  },
  {
    name: 'Classic Denim Jacket', price: 1999, category: 'Clothing', stock: 6,
    imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80',
    description: 'A timeless denim jacket with a relaxed regular fit.'
  },
  {
    name: 'The Clean Code Book', price: 899, category: 'Books', stock: 10,
    imageUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=800&q=80',
    description: 'A practical programming book for writing readable code.'
  },
  {
    name: 'Daily Planner Notebook', price: 349, category: 'Books', stock: 25,
    imageUrl: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80',
    description: 'A simple lined planner to organise your daily tasks and goals.'
  },
  {
    name: 'Stainless Steel Water Bottle', price: 599, category: 'Accessories', stock: 18,
    imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    description: 'Reusable insulated bottle that keeps drinks cool throughout the day.'
  },
  {
    name: 'Canvas Backpack', price: 1499, category: 'Other', stock: 9,
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    description: 'A durable canvas backpack with room for books and a laptop.'
  }
];

async function seedProducts() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is missing. Add it to server/.env first.');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    let added = 0;
    let testUser = await User.findOne({ username: 'TEST' });
    if (!testUser) testUser = await User.create({ username: 'TEST', password: 'Test@123' });

    for (const product of products) {
      const alreadyExists = await Product.findOne({ name: product.name, createdBy: testUser._id });
      if (!alreadyExists) {
        await Product.create({ ...product, createdBy: testUser._id });
        added++;
      }
    }

    console.log(`TEST user is ready. ${added} dummy product(s) were added to this account.`);
  } catch (error) {
    console.error('Could not seed products:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();
