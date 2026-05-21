import { FaSearch } from 'react-icons/fa';

const SearchBar = ({ value, onChange, onSubmit, placeholder = 'Search...' }) => (
  <form onSubmit={onSubmit} className="relative">
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full border border-gray-200 rounded-xl py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/40 bg-white placeholder:text-gray-400 transition-all"
    />
    <button
      type="submit"
      className="absolute right-3 top-1/2 -translate-y-1/2 text-primary"
    >
      <FaSearch size={14} />
    </button>
  </form>
);

export default SearchBar;
