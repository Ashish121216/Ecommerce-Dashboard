interface OrderStatusUpdateProps {
  status: 'pending' | 'completed' | 'cancelled' | '';
  onStatusChange: (status: 'pending' | 'completed' | 'cancelled') => void;
  onUpdate: () => void;
  isUpdating: boolean;
  disabled?: boolean;
}

export const OrderStatusUpdate = ({
  status,
  onStatusChange,
  onUpdate,
  isUpdating,
  disabled = false,
}: OrderStatusUpdateProps) => {
  return (
    <>
      <h3 className="text-lg font-bold text-gray-900">Update Status</h3>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          New Status
        </label>
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value as 'pending' | 'completed' | 'cancelled')}
          disabled={isUpdating || disabled}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
        >
          <option value="">Select status</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <button
        onClick={onUpdate}
        disabled={!status || isUpdating || disabled}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
      >
        {isUpdating ? 'Updating...' : 'Update Status'}
      </button>
    </>
  );
};
