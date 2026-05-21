import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

/**
 * Custom hook for data fetching with loading/error states
 * @param {string} url - API endpoint
 * @param {object} params - Query params
 * @param {boolean} immediate - Whether to fetch immediately
 */
const useFetch = (url, params = {}, immediate = true) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (overrideParams) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(url, { params: overrideParams || params });
      setData(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  useEffect(() => {
    if (immediate) fetchData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  return { data, loading, error, refetch: fetchData };
};

export default useFetch;
