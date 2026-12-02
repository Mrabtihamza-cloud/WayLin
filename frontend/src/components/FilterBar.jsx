export default function FilterBar({ filters, setFilters, onApply }) {
  
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleReset = () => {
    setFilters({ type: '', minPrice: '', maxPrice: '' });
  };

  return (
    <div className="filter-bar">
      <select name="type" value={filters.type} onChange={handleChange}>
        <option value="">كل الأنواع</option>
        <option value="Economy">اقتصادية (Economy)</option>
        <option value="Sedan">سيدان (Sedan)</option>
        <option value="SUV">دفع رباعي (SUV)</option>
        <option value="Luxury">فخمة (Luxury)</option>
      </select>

      <input 
        type="number" 
        name="minPrice" 
        placeholder="أقل ثمن (DH)" 
        value={filters.minPrice} 
        onChange={handleChange} 
      />
      
      <input 
        type="number" 
        name="maxPrice" 
        placeholder="أقصى ثمن (DH)" 
        value={filters.maxPrice} 
        onChange={handleChange} 
      />

      <button onClick={onApply}>🔍 بحث</button>
      <button onClick={handleReset} style={{ backgroundColor: '#dc3545' }}>
        مسح
      </button>
    </div>
  );
}