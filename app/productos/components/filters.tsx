import { useEffect, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';

const Filters = ({
  search,
  category,
  sortBy,
  onChange,
}: {
  search: string;
  category: string;
  sortBy: string;
  onChange: (key: string, value: string) => void;
}) => {
  const [localSearch, setLocalSearch] = useState(search);

  const debouncedSearch = useDebounce(localSearch, 500);

  useEffect(() => {
    setLocalSearch(search);
  }, [search]);

  useEffect(() => {
    onChange('search', debouncedSearch);
  }, [debouncedSearch]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalSearch(e.target.value);
  };

  const handleCategory = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange('category', e.target.value);
  };

  const handleSortBy = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange('sortBy', e.target.value);
  };

  return (
    <>
      <input
        type='text'
        placeholder='Search'
        value={localSearch}
        onChange={handleSearch}
      />
      <select value={category} onChange={handleCategory}>
        <option value=''>All</option>
        <option value="men's clothing">Men's Clothing</option>
        <option value="women's clothing">Women's Clothing</option>
        <option value='jewelery'>Jewelery</option>
        <option value='electronics'>Electronics</option>
      </select>
      <select value={sortBy} onChange={handleSortBy}>
        <option value=''>Sort by</option>
        <option value='price'>Price</option>
        <option value='rating'>Rating</option>
      </select>
    </>
  );
};

export default Filters;
