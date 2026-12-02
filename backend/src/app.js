import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import carsRoutes from './routes/cars.js';
import bookingsRoutes from './routes/bookings.js'; // زيد هادا

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: '🚗 WayLin API is running!' });
});

app.use('/api/cars', carsRoutes);
app.use('/api/bookings', bookingsRoutes); // زيد هادا

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});