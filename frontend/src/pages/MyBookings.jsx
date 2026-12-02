import { useEffect, useState } from 'react';
import { getBookings } from '../services/api'; // ⚠️ استعمل هادي (ماشي axios)

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBookings() // ⚠️ هادي هي اللي كتصيفط الـ Token
      .then((res) => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="status-msg">⏳ جاري التحميل...</div>;

  return (
    <div className="container">
      <h2 style={{ marginBottom: '1.5rem', color: '#1a1a2e' }}>📋 حجوزاتي</h2>
      
      {bookings.length === 0 ? (
        <div className="status-msg">ما عندك حتى شي حجز دابا.</div>
      ) : (
        <div className="cars-grid">
          {bookings.map((b) => (
            <div key={b.id} className="car-card" style={{ padding: '1rem' }}>
              <img src={b.car_image} alt={b.car_name} style={{ height: '120px', borderRadius: '8px' }} />
              <div className="car-card-content" style={{ padding: '0.5rem 0' }}>
                <h3>{b.car_name}</h3>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>
                  من: {new Date(b.start_date).toLocaleDateString('fr-FR')} <br/>
                  إلى: {new Date(b.end_date).toLocaleDateString('fr-FR')}
                </p>
                <p className="price" style={{ marginTop: '0.5rem' }}>المجموع: {b.total_price} DH</p>
                <span style={{ 
                  display: 'inline-block', padding: '0.3rem 0.8rem', 
                  backgroundColor: '#ffc107', borderRadius: '4px', fontSize: '0.8rem' 
                }}>
                  {b.status === 'pending' ? '⏳ في الانتظار' : b.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}