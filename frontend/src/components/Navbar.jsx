import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaStar } from 'react-icons/fa';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery } = useAppContext();
  const [localQuery, setLocalQuery] = useState(searchQuery);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(localQuery);
    navigate('/');
  };

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 flex-shrink-0" onClick={() => setSearchQuery('')}>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-primary-400 flex items-center justify-center shadow-sm">
            <FaStar className="text-white text-base" />
          </div>
          <span className="text-lg tracking-tight">
            <span className="font-normal text-gray-800">Review&amp;</span>
            <span className="font-bold text-gray-900">RATE</span>
          </span>
        </Link>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="max-w-lg w-full ml-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              className="w-full border border-gray-200 rounded-xl py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/40 bg-gray-50/50 placeholder:text-gray-400 transition-all"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-primary hover:text-primary-600 transition-colors"
            >
              <FaSearch size={14} />
            </button>
          </div>
        </form>

        {/* Auth links */}
        <nav className="flex items-center gap-6 ml-auto flex-shrink-0">
          <button className="text-sm font-medium text-gray-700 hover:text-primary transition-colors">
            SignUp
          </button>
          <button className="text-sm font-medium text-gray-700 hover:text-primary transition-colors">
            Login
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
