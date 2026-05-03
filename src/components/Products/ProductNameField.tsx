interface ProductNameFieldProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export const ProductNameField = ({ value, onChange, error }: ProductNameFieldProps) => {
  return (
    <div className="mb-4 sm:mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
        Product Name *
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
        placeholder="Enter product name"
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};
