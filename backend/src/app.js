import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import carsRoutes from './routes/cars.js';
import bookingsRoutes from './routes/bookings.js';

dotenv.config();

const app = express();

// CORS - مسموح للـ Frontend المحلي و Vercel
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://waylin-frontend.vercel.app' // ⚠️ بدل هادا بالرابط الحقيقي ديال الـ Frontend ديالك من بعد
  ]
}));

app.use(express.json());

// Route de test
app.get('/', (req, res) => {
  res.json({ message: '🚗 WayLin API is running!' });
});

// Routes
app.use('/api/cars', carsRoutes);
app.use('/api/bookings', bookingsRoutes);

// فـ Localhost، كيخدم السيرفر عادي
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

// ⚠️ هاد السطر مهم بزاف لـ Vercel
export default app;