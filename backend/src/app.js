import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// تفعيل متغيرات البيئة
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Route de test
app.get('/', (req, res) => {
  res.json({ message: '🚗 WayLin API is running!' });
});

// ملاحظة: الـ Routes ديال السيارات والحجوزات غادي نزيدوهم فالخطوة الجاية

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});