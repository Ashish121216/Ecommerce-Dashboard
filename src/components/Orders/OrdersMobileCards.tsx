import { Link } from 'react-router-dom';
import { Order } from '../../types';

interface OrdersMobileCardsProps {
  orders: Order[];
}

export function OrdersMobileCards({ orders }: OrdersMobileCardsProps) {
  return (
    <div className="md:hidden space-y-3 sm:space-y-4">
      {orders.map((order) => (
        <div
          key={order.id}
          className="bg-white rounded-lg shadow p-3 sm:p-4 space-y-2 sm:space-y-3"
        >
          <div className="flex justify-between items-start gap-2">
            <div>
              <p className="font-bold text-sm sm:text-base text-gray-900">{order.id}</p>
              <p className="text-xs sm:text-sm text-gray-600">{order.customerName}</p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                order.status === 'pending'
                  ? 'bg-amber-100 text-amber-800'
                  : order.status === 'completed'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
              }`}
            >
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </span>
          </div>

          <div className="flex justify-between text-xs sm:text-sm gap-2">
            <div>
              <p className="text-gray-600 text-xs">Items</p>
              <p className="font-bold text-gray-900">
                {order.items.length}
              </p>
            </div>
            <div>
              <p className="text-gray-600 text-xs">Total</p>
              <p className="font-bold text-gray-900">
                ₹{order.total}
              </p>
            </div>
            <div>
              <p className="text-gray-600 text-xs">Date</p>
              <p className="font-bold text-gray-900">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          <Link
            to={`/orders/${order.id}`}
            className="block w-full text-center px-3 sm:px-4 py-2 bg-blue-600 text-white rounded text-xs sm:text-sm font-medium hover:bg-blue-700"
          >
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}
