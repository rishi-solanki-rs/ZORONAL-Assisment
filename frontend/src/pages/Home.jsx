import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import CompanyCard from '../components/CompanyCard';
import FilterSection from '../components/FilterSection';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { useAppContext } from '../context/AppContext';

const Home = () => {
  const { searchQuery } = useAppContext();
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState('');
  const [sort, setSort] = useState('name');

  const fetchCompanies = useCallback(async () => {
    setLoading(true);
    try {
      const params = { sort };
      if (city.trim()) params.city = city.trim();
      if (searchQuery.trim()) params.search = searchQuery.trim();

      const res = await api.get('/companies', { params });
      setCompanies(res.data.companies || []);
    } catch (err) {
      console.error('Error fetching companies:', err);
    } finally {
      setLoading(false);
    }
  }, [city, sort, searchQuery]);

  // Refetch when sort or searchQuery changes
  useEffect(() => {
    fetchCompanies();
  }, [sort, searchQuery]);

  return (
    <div className="max-w-5xl mx-auto px-4 pb-12">
      <FilterSection
        city={city}
        setCity={setCity}
        sort={sort}
        setSort={setSort}
        onSearch={fetchCompanies}
      />

      <div className="border-t border-gray-100 pt-5">
        {loading ? (
          <Loader />
        ) : companies.length === 0 ? (
          <EmptyState
            message="No companies found"
            subMessage={city ? `No results for "${city}"` : 'Try adding a company first!'}
          />
        ) : (
          <div>
            <p className="text-sm text-gray-400 mb-4">
              Result Found: <span className="font-medium text-gray-600">{companies.length}</span>
            </p>
            <div className="flex flex-col gap-3">
              {companies.map((company) => (
                <CompanyCard key={company._id} company={company} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
