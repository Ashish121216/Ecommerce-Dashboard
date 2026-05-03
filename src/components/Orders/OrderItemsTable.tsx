import { Product } from '../../types';

interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
  product?: Product;
}

interface OrderItemsTableProps {
  items: OrderItem[];
  itemCount: number;
}

export const OrderItemsTable = ({ items, itemCount }: OrderItemsTableProps) => {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-base sm:text-lg font-bold text-gray-900">
          Order Items ({itemCount})
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold text-gray-900">
                Product
              </th>
              <th className="px-4 sm:px-6 py-3 text-center text-xs sm:text-sm font-semibold text-gray-900">
                Quantity
              </th>
              <th className="px-4 sm:px-6 py-3 text-right text-xs sm:text-sm font-semibold text-gray-900">
                Price
              </th>
              <th className="px-4 sm:px-6 py-3 text-right text-xs sm:text-sm font-semibold text-gray-900">
                Subtotal
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {items.map((item, index) => (
              <tr key={index}>
                <td className="px-4 sm:px-6 py-3 sm:py-4">
                  <div>
                    <p className="font-medium text-xs sm:text-sm text-gray-900">
                      {item.product?.name || 'Unknown Product'}
                    </p>
                    <p className="text-xs text-gray-600">
                      {item.productId}
                    </p>
                  </div>
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 text-center text-xs sm:text-sm text-gray-900">
                  {item.quantity}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm text-gray-900">
                  ₹{item.price}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm font-medium text-gray-900">
                  ₹{item.quantity * item.price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
