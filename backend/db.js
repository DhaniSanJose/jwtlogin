// ===== db.js =====
// 📘 Gumagawa ng koneksyon sa MySQL database

import mysql from 'mysql2';
import dotenv from 'dotenv';
dotenv.config();

// ⚙️ I-setup ang koneksyon
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME
});

// 🔌 I-connect sa database
db.connect(err => {
  if (err) console.log('❌ Error sa koneksyon:', err);
  else console.log('✅ Nakakonekta sa MySQL database');
});

export default db;
