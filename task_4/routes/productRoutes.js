const express = require('express');
const router = express.Router();
const logger = require('../middleware/logger');
const { protect, adminOnly } = require('../middleware/auth');
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

router.use(logger);

// GET маршрути - доступні для всіх авторизованих користувачів
router.get('/', protect, getAllProducts);
router.get('/:id', protect, getProductById);

// POST, PUT, DELETE - тільки для адміністраторів
router.post('/', protect, adminOnly, createProduct);
router.put('/:id', protect, adminOnly, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);

module.exports = router;
