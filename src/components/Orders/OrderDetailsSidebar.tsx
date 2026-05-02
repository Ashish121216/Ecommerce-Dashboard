import { Order } from '../../types';
import { OrderStatusUpdate } from './OrderStatusUpdate';
import { OrderSummary } from './OrderSummary';

interface OrderDetailsSidebarProps {
  order: Order;
  newStatus: 'pending' | 'completed' | 'cancelled' | '';
  onStatusChange: (status: 'pending' | 'completed' | 'cancelled') => void;
  onUpdate: () => void;
  isUpdating: boolean;
}

export const OrderDetailsSidebar = ({
  order,
  newStatus,
  onStatusChange,
  onUpdate,
  isUpdating,
}: OrderDetailsSidebarProps) => {
  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        <OrderStatusUpdate
          status={newStatus}
          onStatusChange={onStatusChange}
          onUpdate={onUpdate}
          isUpdating={isUpdating}
        />

        <OrderSummary total={order.total} />
      </div>
    </div>
  );
};
