import { Order } from '../../types';

interface OrderHeaderInfoProps {
  order: Order;
  statusColor: Record<string, string>;
}

export const OrderHeaderInfo = ({ order, statusColor }: OrderHeaderInfoProps) => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-gray-600">Customer</p>
          <p className="text-lg font-bold text-gray-900">
            {order.customerName}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Order Date</p>
          <p className="text-lg font-bold text-gray-900">
            {new Date(order.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Status</p>
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
              statusColor[order.status]
            }`}
          >
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </span>
        </div>
        <div>
          <p className="text-sm text-gray-600">Total</p>
          <p className="text-lg font-bold text-gray-900">
            ₹{order.total}
          </p>
        </div>
      </div>
    </div>
  );
};
