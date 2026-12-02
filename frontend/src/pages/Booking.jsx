import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getCarById, createBooking } from '../services/api';

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [form, setForm] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    start_date: '',
    end_date: ''
  });

  useEffect(() => {
    getCarById(id)
      .then((res) => {
        setCar(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError('خطأ في جلب بيانات السيارة');
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // إرسال الحجز للـ API
    createBooking({ ...form, car_id: id })
      .then(() => {
        alert('✅ تم إرسال طلب الحجز بنجاح! غادي نتواصلو معاك قريباً.');
        navigate('/');
      })
      .catch((err) => {
        setError(err.response?.data?.error || 'حدث خطأ أثناء الحجز');
      });
  };

  if (loading) return <div className="status-msg">⏳ جاري التحميل...</div>;
  if (!car) return <div className="status-msg">❌ السيارة غير موجودة</div>;

  return (
    <div className="container">
      <Link to={`/cars/${car.id}`} className="btn-back">← رجوع للسيارة</Link>
      
      <div className="booking-form">
        <h2>حجز: {car.name}</h2>
        <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#666' }}>
          الثمن: {car.price_per_day} DH / اليوم
        </p>

        {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>الاسم الكامل</label>
            <input type="text" name="customer_name" required onChange={handleChange} placeholder="" />
          </div>

          <div className="form-group">
            <label>البريد الإلكتروني</label>
            <input type="email" name="customer_email" required onChange={handleChange} placeholder="example@email.com" />
          </div>

          <div className="form-group">
            <label>رقم الهاتف</label>
            <input type="tel" name="customer_phone" required onChange={handleChange} placeholder="06XXXXXXXX" />
          </div>

          <div className="form-group">
            <label>تاريخ البداية</label>
            <input type="date" name="start_date" required onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>تاريخ النهاية</label>
            <input type="date" name="end_date" required onChange={handleChange} />
          </div>

          <button type="submit" className="btn-submit">✅ تأكيد الحجز</button>
        </form>
      </div>
    </div>
  );
}