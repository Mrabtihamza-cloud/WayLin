import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCarById } from '../services/api';

export default function CarDetails() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCarById(id)
      .then((res) => {
        setCar(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="status-msg">⏳ جاري التحميل...</div>;
  if (!car) return <div className="status-msg">❌ السيارة غير موجودة</div>;

  return (
    <div className="container">
      <Link to="/" className="btn-back">← رجوع للسيارات</Link>
      
      <div className="car-details-container">
        <img src={car.image_url} alt={car.name} className="car-details-img" />
        
        <div className="car-details-info">
          <h1>{car.name}</h1>
          <p className="type" style={{ color: '#666', marginBottom: '1rem' }}>
            {car.brand} • {car.type}
          </p>
          
          <div className="specs">
            <p><strong>علبة السرعة:</strong> {car.transmission}</p>
            <p><strong>عدد المقاعد:</strong> {car.seats}</p>
            <p><strong>الوقود:</strong> {car.fuel}</p>
            <p><strong>الحالة:</strong> {car.available ? '✅ متوفرة' : '❌ غير متوفرة'}</p>
          </div>

          <p className="description">{car.description}</p>
          
          <div className="price-tag">{car.price_per_day} DH <span style={{fontSize: '1rem', color: '#666'}}>/ اليوم</span></div>
          
          <Link to={`/booking/${car.id}`} className="btn-book">
            🗓️ احجز هذه السيارة الآن
          </Link>
        </div>
      </div>
    </div>
  );
}