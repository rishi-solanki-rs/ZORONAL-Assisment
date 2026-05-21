import { MdMyLocation } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

const FilterSection = ({ city, setCity, sort, setSort, onSearch }) => {
  const navigate = useNavigate();

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onSearch();
  };

  return (
    <div className="flex flex-wrap items-end gap-4 py-6">
      {/* City input */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-600">Select City</label>
        <div className="relative">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Indore, Madhya Pradesh, India"
            className="border border-gray-200 rounded-lg py-2.5 pl-4 pr-9 text-sm w-72 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/40 bg-white placeholder:text-gray-400 transition-all"
          />
          <MdMyLocation className="absolute right-3 top-1/2 -translate-y-1/2 text-primary text-base" />
        </div>
      </div>

      {/* Find Company button */}
      <button
        onClick={onSearch}
        className="bg-primary text-white px-6 py-2.5 rounded-lg font-medium hover:bg-primary-600 active:bg-primary-700 transition-colors text-sm"
      >
        Find Company
      </button>

      {/* Add Company button */}
      <button
        onClick={() => navigate('/add-company')}
        className="bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary-600 active:bg-primary-700 transition-colors text-sm"
      >
        + Add Company
      </button>

      {/* Sort dropdown */}
      <div className="ml-auto flex items-center gap-2.5">
        <label className="text-sm font-medium text-gray-600 whitespace-nowrap">Sort:</label>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-gray-200 rounded-lg py-2.5 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-primary/15 bg-white text-gray-700 appearance-none cursor-pointer"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '16px' }}
        >
          <option value="name">Name</option>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>
      </div>
    </div>
  );
};

export default FilterSection;
