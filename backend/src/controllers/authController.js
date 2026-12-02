import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../config/db.js';

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'جميع الحقول مطلوبة' });

    const userExists = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userExists.rows.length > 0) return res.status(400).json({ error: 'الإيميل مستعمل من قبل' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
      [name, email, hashedPassword]
    );

    res.status(201).json({ message: '✅ تم التسجيل بنجاح', user: result.rows[0] });
  } catch (error) {
    console.error('❌ Erreur register:', error);
    res.status(500).json({ error: 'خطأ في السيرفر' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'الإيميل والباسورد مطلوبين' });

    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) return res.status(400).json({ error: 'الإيميل أو الباسورد غلط' });

    const user = result.rows[0];

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ error: 'الإيميل أو الباسورد غلط' });

    // ⚠️ هنا كنصاوبو الـ Token، خاص JWT_SECRET يكون موجود فـ .env
  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({ message: '✅ تم تسجيل الدخول بنجاح', token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (error) {
    console.error('❌ Erreur login:', error);
    res.status(500).json({ error: 'خطأ في السيرفر' });
  }
};