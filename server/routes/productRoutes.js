const express = require('express');
const controller = require('../controllers/productController');
const protect = require('../middleware/authMiddleware');

const router = express.Router();
router.use(protect);
router.route('/').get(controller.getProducts).post(controller.createProduct);
router.route('/:id').get(controller.getProductById).put(controller.updateProduct).delete(controller.deleteProduct);

module.exports = router;
