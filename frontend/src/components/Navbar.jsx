import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
        <h1>🚗 WayLin</h1>
      </Link>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>السيارات</Link>
        <Link to="/my-bookings" style={{ color: 'white', textDecoration: 'none' }}>حجوزاتي</Link>
      </div>
    </nav>
  );
}