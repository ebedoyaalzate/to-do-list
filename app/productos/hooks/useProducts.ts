import { useEffect, useState } from 'react';
import { Product } from '../types/products';

function useProducts({
  search,
  category,
  sortBy,
}: {
  search: string;
  category: string;
  sortBy: string;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchProducts = async () => {
      try {
        setError(null);
        setLoading(true);
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        if (category) params.set('category', category);
        if (sortBy) params.set('sortBy', sortBy);

        const response = await fetch(
          `https://fakestoreapi.com/products?${params.toString()}`,
          {
            signal: controller.signal,
          },
        );
        const data: Product[] = await response.json();
        setProducts(data);
      } catch (error: any) {
        if (error.name !== 'AbortError') {
          setError(error.message);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
    return () => controller.abort();
  }, [search, category, sortBy]);

  return { products, loading, error };
}

export default useProducts;
