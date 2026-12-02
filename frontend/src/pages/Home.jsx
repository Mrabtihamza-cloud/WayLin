import { useEffect, useState } from 'react';
import { getCars } from '../services/api';

export default function Home() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCars()
      .then((response) => {
        setCars(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur:", err);
        setError("حدث خطأ أثناء جلب السيارات");
        setLoading(false);
      });
  }, []);

  if (loading) return <h1>جاري التحميل... ⏳</h1>;
  if (error) return <h1>{error}</h1>;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>🚗 WayLin - السيارات المتوفرة</h1>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {cars.map((car) => (
          <div key={car.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', width: '250px' }}>
            <img src={car.image_url} alt={car.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '5px' }} />
            <h3>{car.name}</h3>
            <p style={{ color: '#666' }}>{car.type} | {car.transmission}</p>
            <p style={{ fontWeight: 'bold', color: '#007bff' }}>{car.price_per_day} DH / jour</p>
          </div>
        ))}
      </div>
    </div>
  );
}