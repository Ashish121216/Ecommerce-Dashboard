import { Order } from '../../types';

interface OrdersFiltersProps {
  selectedStatus: Order['status'] | 'all';
  onStatusChange: (status: Order['status'] | 'all') => void;
}

const STATUS_OPTIONS = ['all', 'pending', 'completed', 'cancelled'] as const;

export function OrdersFilters({
  selectedStatus,
  onStatusChange,
}: OrdersFiltersProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Filter by Status
      </label>
      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map((status) => (
          <button
            key={status}
            onClick={() => onStatusChange(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              selectedStatus === status
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}
