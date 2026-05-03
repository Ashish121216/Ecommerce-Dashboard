interface ProductRatingFieldProps {
  value: number;
  onChange: (value: number) => void;
  error?: string;
}

export const ProductRatingField = ({ value, onChange, error }: ProductRatingFieldProps) => {
  return (
    <div className="mb-4 sm:mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
        Rating (1-5) *
      </label>
      <input
        type="number"
        step="0.1"
        min="1"
        max="5"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
        placeholder="3.5"
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};
