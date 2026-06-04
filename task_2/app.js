const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// підключення до бази даних
const DB_URI = 'mongodb+srv://<username>:<password>@cluster0.mongodb.net/lab27?retryWrites=true&w=majority';

mongoose.connect(DB_URI)
  .then(() => console.log('Підключено до MongoDB'))
  .catch((err) => console.log('Помилка:', err.message));

// схема продукту
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    default: 'Загальне'
  },
  inStock: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

// модель продукту
const Product = mongoose.model('Product', productSchema);

// логування запитів
app.use((req, res, next) => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.url}`);
  next();
});

// GET /products - отримати всі продукти
app.get('/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Помилка сервера', error: err.message });
  }
});

// GET /products/:id - отримати продукт за id
app.get('/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Продукт не знайдено' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Помилка сервера', error: err.message });
  }
});

// POST /products - створити новий продукт
app.post('/products', async (req, res) => {
  try {
    const { name, price, category, inStock } = req.body;
    const newProduct = new Product({ name, price, category, inStock });
    const saved = await newProduct.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Помилка створення', error: err.message });
  }
});

// PUT /products/:id - оновити продукт
app.put('/products/:id', async (req, res) => {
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
});

// DELETE /products/:id - видалити продукт
app.delete('/products/:id', async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Продукт не знайдено' });
    }
    res.json({ message: 'Продукт видалено успішно' });
  } catch (err) {
    res.status(500).json({ message: 'Помилка сервера', error: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущено на порту ${PORT}`);
});
