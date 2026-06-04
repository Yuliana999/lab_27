# Лабораторна робота №27
## Тема: Express + MongoDB

### Структура проекту

```
lab_27/
├── task_1/         - Підключення до MongoDB
├── task_2/         - CRUD операції з Mongoose
├── task_3/         - Декомпозиція коду
└── task_4/         - Автентифікація та авторизація
```

---

### Завдання 1 - Підключення до MongoDB

Простий Express сервер з підключенням до MongoDB Atlas.

**Запуск:**
```
cd task_1
npm install
node app.js
```

---

### Завдання 2 - CRUD операції

Реалізовано всі чотири операції:
- `GET /products` — отримати всі продукти
- `GET /products/:id` — отримати продукт за ID
- `POST /products` — створити продукт
- `PUT /products/:id` — оновити продукт
- `DELETE /products/:id` — видалити продукт

**Запуск:**
```
cd task_2
npm install
node app.js
```

---

### Завдання 3 - Декомпозиція коду

Структура файлів:
```
task_3/
├── app.js
├── config/db.js
├── models/Product.js
├── controllers/productController.js
├── routes/productRoutes.js
└── middleware/logger.js
```

**Запуск:**
```
cd task_3
npm install
node app.js
```

---

### Завдання 4 - Автентифікація та авторизація

Додано JWT авторизацію з ролями користувачів:
- `admin` — може переглядати, створювати, оновлювати та видаляти продукти
- `user` — може лише переглядати продукти

**Маршрути авторизації:**
- `POST /auth/register` — реєстрація
- `POST /auth/login` — вхід (повертає JWT токен)

**Використання токена:**
Передавати в заголовку: `Authorization: Bearer <token>`

**Запуск:**
```
cd task_4
npm install
node app.js
```
