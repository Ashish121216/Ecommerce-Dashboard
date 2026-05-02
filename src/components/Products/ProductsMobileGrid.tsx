import { Product } from '../../types';
import { ProductCard } from './ProductsMobileView';

interface ProductsMobileGridProps {
  products: Product[];
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
}

export const ProductsMobileGrid = ({
  products,
  onToggleStatus,
  onDelete,
}: ProductsMobileGridProps) => {
  return (
    <div className="md:hidden space-y-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
