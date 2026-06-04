const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = 'mij_sekretnij_klyuch_lab27';

// перевіряємо токен
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'Доступ заборонено. Увійдіть в систему' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Токен недійсний' });
  }
};

// перевіряємо чи є користувач адміністратором
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: 'Доступ лише для адміністраторів' });
};

module.exports = { protect, adminOnly, JWT_SECRET };
