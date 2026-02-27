'use client';

import Filters from './components/filters';
import { ProductsList } from './components/ProductsList';
import useProducts from './hooks/useProducts';
import { useRouter, useSearchParams } from 'next/navigation';

export default function Productos() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const search = searchParams.get('search') ?? '';
  const category = searchParams.get('category') ?? '';
  const sortBy = searchParams.get('sortBy') ?? '';

  const { products, loading, error } = useProducts({
    search,
    category,
    sortBy,
  });

  const handleOnChangeFilters = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`?${params.toString()}`);
  };

  return (
    <div>
      <h1>Productos</h1>
      <Filters
        search={search}
        category={category}
        sortBy={sortBy}
        onChange={handleOnChangeFilters}
      />
      <ProductsList products={products} error={error} loading={loading} />
    </div>
  );
}
