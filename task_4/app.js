const express = require('express');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
app.use(express.json());

// підключення до бази даних
connectDB();

// маршрути
app.use('/auth', authRoutes);
app.use('/products', productRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущено на порту ${PORT}`);
});
