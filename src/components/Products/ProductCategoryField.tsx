import { useState } from "react";

interface ProductCategoryFieldProps {
  value: string;
  onChange: (value: string) => void;
  categories: string[];
  error?: string;
}

export const ProductCategoryField = ({
  value,
  onChange,
  categories,
  error,
}: ProductCategoryFieldProps) => {
  const [newCategory, setNewCategory] = useState('');
  return (
    <div className="mb-4 sm:mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
        Category *
      </label>
      <select
        value={value === '__new__' ? '__new__' : (value || '')}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      >
        <option value="">Select a category</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
        {value && value !== '__new__' && !categories.includes(value) && (
          <option key={value} value={value}>
            {value}
          </option>
        )}
        <option value="__new__">Add new category...</option>
      </select>

      {value === '__new__' && (
        <>
        <input
          type="text"
          placeholder="Enter new category"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mt-2"
        />
        <button
        type="submit"
        onClick={(e) => {
          e.preventDefault();
          onChange(newCategory);
          setNewCategory('');
        }}
        className="p-2 m-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium"
      >
        Add Category
      </button>
        </>
      )}

      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};
