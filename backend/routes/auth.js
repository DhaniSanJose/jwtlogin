// ===== routes/auth.js =====
// 📘 Handles registration, login, at pagkuha ng users (protected route)

import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../db.js';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

// 🔐 Middleware para i-verify ang token
function verifyToken(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(403).json({ message: 'Walang token' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next(); // magpatuloy sa susunod na route
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
}

// 📝 REGISTER ROUTE
router.post('/register', (req, res) => {
  const { username, password } = req.body;

  // 🔒 I-hash ang password
  const hashedPassword = bcrypt.hashSync(password, 10);

  // 💾 I-save sa database
  db.query(
    'INSERT INTO users (username, password) VALUES (?, ?)',
    [username, hashedPassword],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Error sa database' });
      res.json({ message: 'User registered successfully!' });
    }
  );
});

// 🔑 LOGIN ROUTE
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  db.query('SELECT * FROM users WHERE username = ?', [username], (err, result) => {
    if (err) return res.status(500).json({ message: 'Error sa database' });
    if (result.length === 0) return res.status(404).json({ message: 'User not found' });

    const user = result[0];

    // 🔐 I-compare ang password
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Maling password' });

    // 🪪 Gumawa ng JWT token
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.json({ message: 'Login success!', token });
  });
});

// 👥 GET USERS (Protected Route)
router.get('/users', verifyToken, (req, res) => {
  db.query('SELECT id, username FROM users', (err, result) => {
    if (err) return res.status(500).json({ message: 'Error sa database' });
    res.json(result);
  });
});

export default router;
