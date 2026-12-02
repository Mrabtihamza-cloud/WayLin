import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
        <h1>🚗 WayLin</h1>
      </Link>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>السيارات</Link>
        {user ? (
          <>
            <Link to="/my-bookings" style={{ color: 'white', textDecoration: 'none' }}>حجوزاتي</Link>
            <span style={{ color: '#ffc107' }}>👤 {user.name}</span>
            <button onClick={handleLogout} style={{ background: 'red', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '5px', cursor: 'pointer' }}>
              خروج
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>دخول</Link>
            <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>تسجيل</Link>
          </>
        )}
      </div>
    </nav>
  );
}