import jwt from 'jsonwebtoken';

export const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'غير مصرح، خاصك تسجل الدخول' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    console.error('❌ Erreur Token:', error.message); // ⚠️ زيد هادا باش نشوفو الخطأ
    res.status(401).json({ error: 'Token غير صالح' });
  }
};