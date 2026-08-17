const mongoose = require('mongoose');
const Product = require('../models/Product');

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

exports.getProducts = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.max(parseInt(req.query.limit, 10) || 9, 1);
    const search = req.query.search ? req.query.search.trim() : '';
    const category = req.query.category ? req.query.category.trim() : '';
    const sort = req.query.sort || 'newest';

    const userObjectId = isValidId(req.user.id)
      ? new mongoose.Types.ObjectId(req.user.id)
      : req.user.id;

    const filter = { createdBy: userObjectId };
    if (search) filter.name = { $regex: search, $options: 'i' };
    if (category) filter.category = category;

    const totalProducts = await Product.countDocuments(filter);

    // Aggregation pipeline to compute accurate inventory analytics
    const analysisResult = await Product.aggregate([
      { $match: filter },
      {
        $group: {
          _id: null,
          totalProducts: { $sum: 1 },
          totalStock: { $sum: '$stock' },
          totalValue: { $sum: { $multiply: ['$price', '$stock'] } },
          avgUnitPrice: { $avg: '$price' },
          lowStock: {
            $sum: {
              $cond: [
                { $and: [{ $gt: ['$stock', 0] }, { $lte: ['$stock', 5] }] },
                1,
                0
              ]
            }
          },
          outOfStock: {
            $sum: {
              $cond: [{ $eq: ['$stock', 0] }, 1, 0]
            }
          }
        }
      }
    ]);

    let products;
    // 2. Total stock wise (combined total value = price * stock)
    if (sort === 'stock-wise-high' || sort === 'stock-wise-low' || sort === 'value-high' || sort === 'value-low') {
      const sortDirection = (sort === 'stock-wise-high' || sort === 'value-high') ? -1 : 1;
      products = await Product.aggregate([
        { $match: filter },
        {
          $addFields: {
            totalValue: { $multiply: ['$price', '$stock'] }
          }
        },
        { $sort: { totalValue: sortDirection, createdAt: -1 } },
        { $skip: (page - 1) * limit },
        { $limit: limit }
      ]);
    } else {
      // 1. Per pc price or standard sort
      const sortMap = {
        newest: { createdAt: -1 },
        'name-asc': { name: 1 },
        'per-pc-low': { price: 1 },       // Per pc: Low to High
        'per-pc-high': { price: -1 },     // Per pc: High to Low
        'price-low': { price: 1 },
        'price-high': { price: -1 }
      };

      products = await Product.find(filter)
        .sort(sortMap[sort] || sortMap.newest)
        .skip((page - 1) * limit)
        .limit(limit);
    }

    const analysis = analysisResult[0] || {
      totalProducts: 0,
      totalStock: 0,
      totalValue: 0,
      avgUnitPrice: 0,
      lowStock: 0,
      outOfStock: 0
    };

    res.json({
      products,
      currentPage: page,
      totalProducts,
      totalPages: Math.ceil(totalProducts / limit),
      analysis
    });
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
  } catch (error) {
    res.status(500).json({ message: 'Could not load product.' });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create({ ...req.body, createdBy: req.user.id });
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(400).json({ message: 'Invalid product ID.' });
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(400).json({ message: 'Invalid product ID.' });
  try {
    const product = await Product.findOneAndDelete({ _id: req.params.id, createdBy: req.user.id });
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json({ message: 'Product deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Could not delete product.' });
  }
};
