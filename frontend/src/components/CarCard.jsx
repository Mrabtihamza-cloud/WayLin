import { Link } from 'react-router-dom';

export default function CarCard({ car }) {
  return (
    <div className="car-card">
      <img src={car.image_url} alt={car.name} />
      <div className="car-card-content">
        <h3>{car.name}</h3>
        <p className="type">{car.brand} • {car.type} • {car.transmission}</p>
        <p className="price">{car.price_per_day} DH / jour</p>
        {/* الرابط هادا غادي يخدم فالخطوة الجاية */}
        <Link to={`/cars/${car.id}`} className="btn-details">
          التفاصيل
        </Link>
      </div>
    </div>
  );
}