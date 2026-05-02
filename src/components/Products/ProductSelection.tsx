import { Product } from '../../types';

interface ProductSelectionProps {
  filteredProducts: Product[];
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onAddToCart: (product: Product) => void;
  cartItemsCount: (productId: string) => number;
}

export const ProductSelection = ({
  filteredProducts,
  searchTerm,
  onSearchChange,
  onAddToCart,
  cartItemsCount,
}: ProductSelectionProps) => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-4">
        Select Products
      </h2>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Product Grid */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredProducts.length === 0 ? (
          <p className="text-gray-600 text-center py-4">
            No products available
          </p>
        ) : (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <div className="flex-1">
                <p className="font-medium text-gray-900">
                  {product.name}
                </p>
                <p className="text-sm text-gray-600">
                  ₹{product.price} ({product.stock} in stock)
                </p>
              </div>
              <button
                type="button"
                onClick={() => onAddToCart(product)}
                disabled={
                  product.stock === 0 ||
                  cartItemsCount(product.id) >= product.stock
                }
                className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
