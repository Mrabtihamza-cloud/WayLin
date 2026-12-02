import express from 'express';
import { createBooking } from '../controllers/bookingsController.js';

const router = express.Router();

// POST /api/bookings (إنشاء حجز)
router.post('/', createBooking);

export default router;