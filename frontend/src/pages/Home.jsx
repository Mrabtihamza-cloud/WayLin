import { useEffect, useState } from 'react';
import { getCars } from '../services/api';
import CarCard from '../components/CarCard';
import FilterBar from '../components/FilterBar';

export default function Home() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // حالة الفلاتر (تتبدل مع كل ضغطة زر)
  const [filters, setFilters] = useState({ type: '', minPrice: '', maxPrice: '' });
  // حالة الفلاتر المطبقة (كتتبدل غير ملي كنضغطو على زر البحث)
  const [appliedFilters, setAppliedFilters] = useState({});

  // جلب السيارات كل مرة كيتبدل فيها appliedFilters
  useEffect(() => {
    setLoading(true);
    getCars(appliedFilters)
      .then((response) => {
        setCars(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur:", err);
        setError("حدث خطأ أثناء جلب السيارات");
        setLoading(false);
      });
  }, [appliedFilters]);

  const handleApplyFilter = () => {
    setAppliedFilters(filters);
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <h1>🚗 WayLin</h1>
      </nav>

      <div className="container">
        {/* Filter Bar */}
        <FilterBar 
          filters={filters} 
          setFilters={setFilters} 
          onApply={handleApplyFilter} 
        />

        {/* Loading / Error */}
        {loading && <div className="status-msg">⏳ جاري التحميل...</div>}
        {error && <div className="status-msg" style={{ color: 'red' }}>{error}</div>}

        {/* Cars Grid */}
        {!loading && !error && (
          <div className="cars-grid">
            {cars.length === 0 ? (
              <div className="status-msg">😔 لا توجد سيارات مطابقة للبحث</div>
            ) : (
              cars.map((car) => <CarCard key={car.id} car={car} />)
            )}
          </div>
        )}
      </div>
    </>
  );
}