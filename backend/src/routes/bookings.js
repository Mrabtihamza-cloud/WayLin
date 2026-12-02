import express from 'express';
import { createBooking, getBookings } from '../controllers/bookingsController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// ⚠️ protect كتحمي المسار، يعني خاص الـ Token يكون صحيح
router.post('/', protect, createBooking);
router.get('/', protect, getBookings);

export default router;