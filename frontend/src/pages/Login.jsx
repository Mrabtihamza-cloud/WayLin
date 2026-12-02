import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(form);
      // ⚠️ هنا كنحفظو الـ Token فـ LocalStorage
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      navigate('/');
      window.location.reload(); // باش يتحدث الـ Navbar
    } catch (err) {
      setError(err.response?.data?.error || 'خطأ في تسجيل الدخول');
    }
  };

  return (
    <div className="container">
      <div className="booking-form">
        <h2>تسجيل الدخول</h2>
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>البريد الإلكتروني</label>
            <input type="email" required onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="form-group">
            <label>كلمة السر</label>
            <input type="password" required onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          <button type="submit" className="btn-submit">دخول</button>
        </form>
        <p style={{ marginTop: '1rem', textAlign: 'center' }}>
          ما عندكش حساب؟ <Link to="/register">سجل هنا</Link>
        </p>
      </div>
    </div>
  );
}