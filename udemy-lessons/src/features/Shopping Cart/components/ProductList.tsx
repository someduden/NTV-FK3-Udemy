import { useProducts } from '../hooks/useProducts';
import type { Product } from '../types/types';
import { ProductCard } from './ProductCard';

export function ProductList() {
  const { products, loading, error } = useProducts();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {loading && <p>Loading...</p>}
      {error && <div className="error">{error}</div>}
      {products.map((product: Product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
