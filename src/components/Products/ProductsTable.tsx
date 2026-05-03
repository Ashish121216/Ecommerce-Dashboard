import { Link } from 'react-router-dom';
import { Product } from '../../types';

interface ProductsTableProps {
  products: Product[];
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
}

export const ProductsTable = ({
  products,
  onToggleStatus,
  onDelete,
}: ProductsTableProps) => {
  return (
    <div className="hidden md:block bg-white rounded-lg shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold text-gray-900">
              Name
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Category
            </th>
            <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
              Price
            </th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
              Rating
            </th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
              Status
            </th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
              Updated At
            </th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                {product.name}
              </td>
              <td className="px-6 py-4 text-sm text-gray-600">
                {product.category}
              </td>
              <td className="px-6 py-4 text-sm text-gray-900 text-right">
                ₹{product.price}
              </td>
              <td className="px-6 py-4 text-sm text-gray-600 text-center">
                {product.rating.toFixed(1)} ⭐
              </td>
              <td className="px-6 py-4 text-sm text-center">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    product.status === 'active'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {product.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-600 text-center">
                {product.updatedAt}
              </td>
              <td className="px-6 py-4 text-sm text-center space-x-2">
                <Link
                  to={`/products/${product.id}/edit`}
                  className="text-blue-600 hover:text-blue-900 font-medium"
                >
                  Edit
                </Link>
                <button
                  onClick={() => onToggleStatus(product.id)}
                  className="text-amber-600 hover:text-amber-900 font-medium"
                >
                  {product.status === 'active' ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  onClick={() => onDelete(product.id)}
                  className="text-red-600 hover:text-red-900 font-medium"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
