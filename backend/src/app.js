import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import carsRoutes from './routes/cars.js';
import bookingsRoutes from './routes/bookings.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();

const allowedOrigins = [
  'http://localhost:5173', // للتطوير المحلي
  'https://way-lin-6lt4.vercel.app' 
];

app.use(cors({
  origin: function (origin, callback) {
    // كنسمحو بالطلبات اللي ماعندهاش Origin (بحال Postman ولا curl)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true // يلا كنتي غادي تستعمل Cookies فـ المستقبل
}));

app.use('/api/auth', authRoutes);

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: '🚗 WayLin API is running!' });
});

app.use('/api/cars', carsRoutes);
app.use('/api/bookings', bookingsRoutes);

if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

export default app;