import { pool } from '../config/db.js';

// دالة إنشاء حجز جديد
export const createBooking = async (req, res) => {
  try {
    const { car_id, customer_name, customer_email, customer_phone, start_date, end_date } = req.body;
    
    // ⚠️ هنا كناخدو ID ديال المستخدم من الـ Token (اللي زادو الـ middleware)
    const user_id = req.user.id; 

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

    // 4. إدخال الحجز في قاعدة البيانات (مع user_id)
    const result = await pool.query(
      `INSERT INTO bookings (car_id, user_id, customer_name, customer_email, customer_phone, start_date, end_date, total_price) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [car_id, user_id, customer_name, customer_email, customer_phone, start_date, end_date, total_price]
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

// دالة جلب جميع الحجوزات ديال المستخدم اللي مسجل الدخول
export const getBookings = async (req, res) => {
  try {
    // كنرجعو غير الحجوزات ديال المستخدم اللي مسجل الدخول (req.user.id)
    const result = await pool.query(`
      SELECT b.*, c.name as car_name, c.image_url as car_image 
      FROM bookings b
      JOIN cars c ON b.car_id = c.id
      WHERE b.user_id = $1
      ORDER BY b.created_at DESC
    `, [req.user.id]);
    
    res.json(result.rows);
  } catch (error) {
    console.error('Erreur getBookings:', error);
    res.status(500).json({ error: 'خطأ في جلب الحجوزات' });
  }
};