const mongoose = require('mongoose');
const Product = require('../models/Product');

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

exports.getProducts = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.max(parseInt(req.query.limit, 10) || 6, 1);
    const search = req.query.search || '';
    const category = req.query.category || '';
    const sort = req.query.sort || 'newest';
    const filter = { createdBy: req.user.id };
    if (search) filter.name = { $regex: search, $options: 'i' };
    if (category) filter.category = category;

    const sortOptions = {
      newest: { createdAt: -1 },
      'name-asc': { name: 1 },
      'price-low': { price: 1 },
      'price-high': { price: -1 },
      'stock-high': { stock: -1 }
    };
    const totalProducts = await Product.countDocuments(filter);
    const analysisResult = await Product.aggregate([
      { $match: filter },
      { $group: {
        _id: null,
        totalStock: { $sum: '$stock' },
        totalValue: { $sum: { $multiply: ['$price', '$stock'] } },
        lowStock: { $sum: { $cond: [{ $and: [{ $gt: ['$stock', 0] }, { $lte: ['$stock', 5] }] }, 1, 0] } },
        outOfStock: { $sum: { $cond: [{ $eq: ['$stock', 0] }, 1, 0] } }
      } }
    ]);
    const products = await Product.find(filter)
      .sort(sortOptions[sort] || sortOptions.newest)
      .skip((page - 1) * limit)
      .limit(limit);

    const analysis = analysisResult[0] || { totalStock: 0, totalValue: 0, lowStock: 0, outOfStock: 0 };
    res.json({ products, currentPage: page, totalProducts, totalPages: Math.ceil(totalProducts / limit), analysis });
  } catch (error) {
    res.status(500).json({ message: 'Could not load products.' });
  }
};

exports.getProductById = async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(400).json({ message: 'Invalid product ID.' });
  try {
    const product = await Product.findOne({ _id: req.params.id, createdBy: req.user.id });
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json(product);
  } catch (error) { res.status(500).json({ message: 'Could not load product.' }); }
};

exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create({ ...req.body, createdBy: req.user.id });
    res.status(201).json(product);
  } catch (error) { res.status(400).json({ message: error.message }); }
};

exports.updateProduct = async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(400).json({ message: 'Invalid product ID.' });
  try {
    const product = await Product.findOneAndUpdate({ _id: req.params.id, createdBy: req.user.id }, req.body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json(product);
  } catch (error) { res.status(400).json({ message: error.message }); }
};

exports.deleteProduct = async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(400).json({ message: 'Invalid product ID.' });
  try {
    const product = await Product.findOneAndDelete({ _id: req.params.id, createdBy: req.user.id });
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json({ message: 'Product deleted successfully.' });
  } catch (error) { res.status(500).json({ message: 'Could not delete product.' }); }
};
