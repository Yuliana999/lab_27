const Product = require('../models/Product');

// отримати всі продукти (доступно всім)
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Помилка сервера', error: err.message });
  }
};

// отримати продукт за id (доступно всім)
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Продукт не знайдено' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Помилка сервера', error: err.message });
  }
};

// створити продукт (тільки для адміністратора)
const createProduct = async (req, res) => {
  try {
    const { name, price, category, inStock } = req.body;
    const newProduct = new Product({ name, price, category, inStock });
    const saved = await newProduct.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Помилка створення', error: err.message });
  }
};

// оновити продукт (тільки для адміністратора)
const updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ message: 'Продукт не знайдено' });
    }
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Помилка оновлення', error: err.message });
  }
};

// видалити продукт (тільки для адміністратора)
const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Продукт не знайдено' });
    }
    res.json({ message: 'Продукт видалено успішно' });
  } catch (err) {
    res.status(500).json({ message: 'Помилка сервера', error: err.message });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
