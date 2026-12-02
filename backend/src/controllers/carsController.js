import { pool } from '../config/db.js';

// دالة جلب جميع السيارات مع الفلترة
export const getCars = async (req, res) => {
  try {
    // جلب المعاملات من الـ URL (query parameters)
    const { type, minPrice, maxPrice } = req.query;

    // بداية الاستعلام
    let query = 'SELECT * FROM cars WHERE available = TRUE';
    const values = [];
    let paramIndex = 1;

    // إذا كان المستخدم اختار نوع معين (SUV, Economy, Luxury...)
    if (type) {
      query += ` AND type = $${paramIndex}`;
      values.push(type);
      paramIndex++;
    }

    // إذا كان المستخدم حدد أقل ثمن
    if (minPrice) {
      query += ` AND price_per_day >= $${paramIndex}`;
      values.push(minPrice);
      paramIndex++;
    }

    // إذا كان المستخدم حدد أعلى ثمن
    if (maxPrice) {
      query += ` AND price_per_day <= $${paramIndex}`;
      values.push(maxPrice);
      paramIndex++;
    }

    // ترتيب النتائج حسب الثمن من الأرخص للأغلى
    query += ' ORDER BY price_per_day ASC';

    // تنفيذ الاستعلام
    const result = await pool.query(query, values);
    
    // إرجاع النتائج
    res.json(result.rows);
  } catch (error) {
    console.error('Erreur getCars:', error);
    res.status(500).json({ error: 'Erreur serveur lors de la récupération des voitures' });
  }
};

// دالة جلب سيارة واحدة بواسطة ID
export const getCarById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM cars WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Voiture non trouvée' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Erreur getCarById:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};