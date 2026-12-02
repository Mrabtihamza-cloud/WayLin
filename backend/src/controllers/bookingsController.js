import { pool } from '../config/db.js';

// دالة إنشاء حجز جديد
export const createBooking = async (req, res) => {
  try {
    const { car_id, customer_name, customer_email, customer_phone, start_date, end_date } = req.body;

    // 1. التحقق من أن جميع الحقول موجودة
    if (!car_id || !customer_name || !customer_email || !customer_phone || !start_date || !end_date) {
      return res.status(400).json({ error: 'جميع الحقول مطلوبة' });
    }

    // 2. التأكد من أن السيارة موجودة
    const carResult = await pool.query('SELECT price_per_day FROM cars WHERE id = $1', [car_id]);
    
    if (carResult.rows.length === 0) {
      return res.status(404).json({ error: 'السيارة غير موجودة' });
    }

    // 3. حساب عدد الأيام والثمن الإجمالي
    const start = new Date(start_date);
    const end = new Date(end_date);
    
    // التأكد من أن تاريخ النهاية بعد تاريخ البداية
    if (end <= start) {
      return res.status(400).json({ error: 'تاريخ النهاية يجب أن يكون بعد تاريخ البداية' });
    }

    const timeDiff = end.getTime() - start.getTime();
    const days = Math.ceil(timeDiff / (1000 * 3600 * 24));
    const pricePerDay = parseFloat(carResult.rows[0].price_per_day);
    const total_price = days * pricePerDay;

    // 4. إدخال الحجز في قاعدة البيانات
    const result = await pool.query(
      `INSERT INTO bookings (car_id, customer_name, customer_email, customer_phone, start_date, end_date, total_price) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [car_id, customer_name, customer_email, customer_phone, start_date, end_date, total_price]
    );

    // 5. إرجاع نتيجة الحجز
    res.status(201).json({
      message: '✅ تم إنشاء الحجز بنجاح',
      booking: result.rows[0]
    });

  } catch (error) {
    console.error('Erreur createBooking:', error);
    res.status(500).json({ error: 'خطأ في السيرفر أثناء الحجز' });
  }
};