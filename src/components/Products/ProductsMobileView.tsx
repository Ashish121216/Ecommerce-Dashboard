import { Link } from 'react-router-dom';
import { Product } from '../../types';

interface ProductCardProps {
  product: Product;
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
}

export const ProductCard = ({
  product,
  onToggleStatus,
  onDelete,
}: ProductCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 space-y-3">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-gray-900">{product.name}</h3>
          <p className="text-sm text-gray-600">{product.category}</p>
        </div>
        <span
          className={`px-2 py-1 rounded text-xs font-semibold ${
            product.status === 'active'
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {product.status === 'active' ? 'Active' : 'Inactive'}
        </span>
      </div>

      <div className="flex justify-between text-sm">
        <div>
          <p className="text-gray-600">Price</p>
          <p className="font-bold text-gray-900">₹{product.price}</p>
        </div>
        <div>
          <p className="text-gray-600">Stock</p>
          <p className="font-bold text-gray-900">{product.stock}</p>
        </div>
        <div>
          <p className="text-gray-600">Rating</p>
          <p className="font-bold text-gray-900">
            {product.rating.toFixed(1)} ⭐
          </p>
        </div>
      </div>

      <div className="flex gap-2 pt-2 border-t">
        <Link
          to={`/products/${product.id}/edit`}
          className="flex-1 text-center px-3 py-2 bg-blue-600 text-white rounded text-sm font-medium hover:bg-blue-700"
        >
          Edit
        </Link>
        <button
          onClick={() => onToggleStatus(product.id)}
          className="flex-1 px-3 py-2 bg-amber-600 text-white rounded text-sm font-medium hover:bg-amber-700"
        >
          {product.status === 'active' ? 'Deactivate' : 'Activate'}
        </button>
        <button
          onClick={() => onDelete(product.id)}
          className="flex-1 px-3 py-2 bg-red-600 text-white rounded text-sm font-medium hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
};
