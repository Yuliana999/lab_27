const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// підключення до MongoDB Atlas
const DB_URI = 'mongodb+srv://<username>:<password>@cluster0.mongodb.net/lab27?retryWrites=true&w=majority';

mongoose.connect(DB_URI)
  .then(() => {
    console.log('Підключено до MongoDB Atlas');
  })
  .catch((err) => {
    console.log('Помилка підключення до MongoDB:', err.message);
  });

app.get('/', (req, res) => {
  res.send('Сервер працює і підключений до MongoDB!');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущено на порту ${PORT}`);
});
