import { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [sortOption, setSortOption] = useState('name');

  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCity('');
    setSortOption('name');
  }, []);

  return (
    <AppContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
        selectedCity,
        setSelectedCity,
        sortOption,
        setSortOption,
        resetFilters,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used inside AppProvider');
  return context;
};
