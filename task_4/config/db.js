const mongoose = require('mongoose');

const connectDB = async () => {
  const DB_URI = 'mongodb+srv://<username>:<password>@cluster0.mongodb.net/lab27?retryWrites=true&w=majority';

  try {
    await mongoose.connect(DB_URI);
    console.log('Підключено до MongoDB Atlas');
  } catch (err) {
    console.log('Помилка підключення до бази даних:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
