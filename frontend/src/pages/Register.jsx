import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      alert('✅ تم التسجيل بنجاح! دابا تقدر تسجل الدخول.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'خطأ في التسجيل');
    }
  };

  return (
    <div className="container">
      <div className="booking-form">
        <h2>إنشاء حساب جديد</h2>
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>الاسم الكامل</label>
            <input type="text" required onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="form-group">
            <label>البريد الإلكتروني</label>
            <input type="email" required onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="form-group">
            <label>كلمة السر</label>
            <input type="password" required onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          <button type="submit" className="btn-submit">تسجيل</button>
        </form>
        <p style={{ marginTop: '1rem', textAlign: 'center' }}>
          عندك حساب؟ <Link to="/login">دخل هنا</Link>
        </p>
      </div>
    </div>
  );
}