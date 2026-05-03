import { useState, useMemo } from 'react';
import { useAppSelector } from '../../store/hooks';
import { Order } from '../../types';
import { EntityHeader } from '../../components/EntityHeader';
import { OrdersFilters } from '../../components/Orders/OrdersFilters';
import { ResultsInfo } from '../../components/ResultsInfo';
import { OrdersTable } from '../../components/Orders/OrdersTable';
import { OrdersMobileCards } from '../../components/Orders/OrdersMobileCards';

export default function OrdersList() {
  const orders = useAppSelector((state) => state.orders.items);
  const loading = useAppSelector((state) => state.orders.loading);

  const [selectedStatus, setSelectedStatus] = useState<Order['status'] | 'all'>(
    'all'
  );

  // Filter orders by status
  const filteredOrders = useMemo(() => {
    if (selectedStatus === 'all') {
      return orders;
    }
    return orders.filter((order) => order.status === selectedStatus);
  }, [orders, selectedStatus]);

  if (loading && orders.length === 0) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-4 sm:space-y-6">
      <EntityHeader
        title="Orders"
        itemCount={orders.length}
        newItemLink="/orders/create"
        newItemLabel="+ New Order"
      />

      <OrdersFilters
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
      />

      <ResultsInfo itemCount={filteredOrders.length} itemLabel="orders" />

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-600">No orders found</p>
        </div>
      ) : (
        <>
          <OrdersTable orders={filteredOrders} />
          <OrdersMobileCards orders={filteredOrders} />
        </>
      )}
    </div>
  );
}
