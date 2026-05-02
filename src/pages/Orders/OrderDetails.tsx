import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { updateOrderStatus } from '../../store/slices/ordersSlice';
import { PageHeader } from '../../components/PageHeader';
import { OrderNotFound } from '../../components/Orders/OrderNotFound';
import { OrderHeaderInfo } from '../../components/Orders/OrderHeaderInfo';
import { OrderItemsTable } from '../../components/Orders/OrderItemsTable';
import { OrderDetailsSidebar } from '../../components/Orders/OrderDetailsSidebar';

export default function OrderDetails() {
  const dispatch = useAppDispatch();
  const { id } = useParams<{ id: string }>();

  const orders = useAppSelector((state) => state.orders.items);
  const products = useAppSelector((state) => state.products.items);
  const loading = useAppSelector((state) => state.orders.loading);

  const [newStatus, setNewStatus] = useState<'pending' | 'completed' | 'cancelled' | ''>('');
  const [isUpdating, setIsUpdating] = useState(false);

  // Find order
  const order = useMemo(() => {
    return orders.find((o) => o.id === id);
  }, [orders, id]);

  const orderItems = useMemo(() => {
    if (!order) return [];
    return order.items.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return {
        ...item,
        product,
      };
    });
  }, [order, products]);

  // Handle status update
  const handleStatusUpdate = async () => {
    if (!order || !newStatus) return;

    setIsUpdating(true);
    try {
      await dispatch(
        updateOrderStatus({
          id: order.id,
          status: newStatus,
        })
      ).unwrap();
      setNewStatus('');
    } catch (error) {
      console.error('Failed to update order:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  if (!order) {
    return <OrderNotFound />;
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  const statusColor = {
    pending: 'bg-amber-100 text-amber-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Order"
        backLink="/orders"
        suffix={order.id}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Info */}
        <div className="lg:col-span-2 space-y-6">
          <OrderHeaderInfo order={order} statusColor={statusColor} />
          <OrderItemsTable items={orderItems} itemCount={order.items.length} />
        </div>

        {/* Sidebar */}
        <OrderDetailsSidebar
          order={order}
          newStatus={newStatus}
          onStatusChange={setNewStatus}
          onUpdate={handleStatusUpdate}
          isUpdating={isUpdating}
        />
      </div>
    </div>
  );
}
