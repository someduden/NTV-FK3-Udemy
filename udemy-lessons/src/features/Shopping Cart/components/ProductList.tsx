import type { Product } from '../types/types';
import { ProductCard } from './ProductCard';

interface ProductsProps {
  products: Product[];
}

export function ProductList({ products }: ProductsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((product: Product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
