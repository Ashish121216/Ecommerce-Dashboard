interface ProductStatusFieldProps {
  value: 'active' | 'inactive';
  onChange: (value: 'active' | 'inactive') => void;
}

export const ProductStatusField = ({ value, onChange }: ProductStatusFieldProps) => {
  return (
    <div className="mb-4 sm:mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
        Status
      </label>
      <div className="flex gap-4">
        {(['active', 'inactive'] as const).map((status) => (
          <label key={status} className="flex items-center">
            <input
              type="radio"
              name="status"
              value={status}
              checked={value === status}
              onChange={(e) =>
                onChange(e.target.value as 'active' | 'inactive')
              }
              className="w-4 h-4 text-blue-600"
            />
            <span className="ml-2 text-gray-700">
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
};
