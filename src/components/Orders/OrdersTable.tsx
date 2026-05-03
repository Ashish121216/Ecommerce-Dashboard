import { Link } from 'react-router-dom';
import { Order } from '../../types';

interface OrdersTableProps {
  orders: Order[];
}

export function OrdersTable({ orders }: OrdersTableProps) {
  return (
    <div className="hidden md:block bg-white rounded-lg shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold text-gray-900">
              Order ID
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Customer
            </th>
            <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
              Items
            </th>
            <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
              Total
            </th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
              Date
            </th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
              Status
            </th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                {order.id}
              </td>
              <td className="px-6 py-4 text-sm text-gray-600">
                {order.customerName}
              </td>
              <td className="px-6 py-4 text-sm text-gray-600 text-right">
                {order.items.length} item{order.items.length !== 1 ? 's' : ''}
              </td>
              <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">
                ₹{order.total}
              </td>
              <td className="px-6 py-4 text-sm text-gray-600 text-center">
                {new Date(order.createdAt).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 text-sm text-center">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    order.status === 'pending'
                      ? 'bg-amber-100 text-amber-800'
                      : order.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                  }`}
                >
                  {order.status.charAt(0).toUpperCase() +
                    order.status.slice(1)}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-center">
                <Link
                  to={`/orders/${order.id}`}
                  className="text-blue-600 hover:text-blue-900 font-medium"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
