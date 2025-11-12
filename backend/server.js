import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
// import uploadRoutes from './routes/upload.js'; // ⬅️ bagong route
import './db.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// 🧩 Static folder para ma-access ang in-upload na files sa browser
app.use('/uploads', express.static('uploads'));

app.use('/api', authRoutes);
// app.use('/api/upload', uploadRoutes); // ⬅️ gamitin ang bagong route

app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on http://localhost:${process.env.PORT}`)
);
