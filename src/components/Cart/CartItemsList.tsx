import { Product } from '../../types';

interface CartItem {
  productId: string;
  quantity: number;
  product?: Product;
}

interface CartItemsListProps {
  cartWithDetails: CartItem[];
  onRemoveItem: (productId: string) => void;
  onQuantityChange: (productId: string, quantity: number) => void;
}

export const CartItemsList = ({
  cartWithDetails,
  onRemoveItem,
  onQuantityChange,
}: CartItemsListProps) => {
  if (cartWithDetails.length === 0) {
    return (
      <p className="text-gray-600 text-center py-4">
        No items in cart
      </p>
    );
  }

  return (
    <div className="space-y-2 sm:space-y-3 max-h-64 overflow-y-auto">
      {cartWithDetails.map((item) => (
        <div
          key={item.productId}
          className="p-3 sm:p-4 bg-gray-50 rounded-lg space-y-2"
        >
          <div className="flex justify-between items-start gap-2">
            <div>
              <p className="font-medium text-xs sm:text-sm text-gray-900">
                {item.product?.name}
              </p>
              <p className="text-xs text-gray-600">
                ₹{item.product?.price || 0} each
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRemoveItem(item.productId)}
              className="text-red-600 hover:text-red-900 text-xs sm:text-sm font-medium whitespace-nowrap"
            >
              Remove
            </button>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">Qty:</label>
            <input
              type="number"
              min="1"
              max={item.product?.stock}
              value={item.quantity}
              onChange={(e) =>
                onQuantityChange(
                  item.productId,
                  parseInt(e.target.value)
                )
              }
              className="w-16 px-2 py-1 border border-gray-300 rounded text-sm"
            />
            <span className="text-sm text-gray-600">
              ₹{item.quantity * (item.product?.price || 0)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
