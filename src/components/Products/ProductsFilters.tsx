interface SortOption {
  key: string;
  order: 'desc' | 'asc';
  label: string;
  sortKey: 'price' | 'updatedAt';
}

interface ProductsFiltersProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  selectedCategories: string[];
  onToggleCategory: (category: string) => void;
  categories: string[];
  selectedStatuses: ('active' | 'inactive')[];
  onToggleStatus: (status: 'active' | 'inactive') => void;
  sortKey: 'price' | 'updatedAt' | null;
  sortOrder: 'asc' | 'desc' | null;
  onSort: (key: 'price' | 'updatedAt' | null, order: 'asc' | 'desc') => void;
}

const sortOptions: SortOption[] = [
  { key: '1', order: 'desc', label: 'Price: high to low', sortKey: 'price' },
  { key: '2', order: 'asc', label: 'Price: low to high', sortKey: 'price' },
  { key: '3', order: 'desc', label: 'Updated: newest', sortKey: 'updatedAt' },
  { key: '4', order: 'asc', label: 'Updated: oldest', sortKey: 'updatedAt' },
];

export const ProductsFilters = ({
  searchTerm,
  onSearchChange,
  selectedCategories,
  onToggleCategory,
  categories,
  selectedStatuses,
  onToggleStatus,
  sortKey,
  sortOrder,
  onSort,
}: ProductsFiltersProps) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 sm:p-6 space-y-3 sm:space-y-4">
      {/* Search */}
      <div>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Categories */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Categories
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onToggleCategory(category)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                selectedCategories.includes(category)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Status */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Status
        </label>
        <div className="flex gap-2">
          {(['active', 'inactive'] as const).map((status) => (
            <button
              key={status}
              onClick={() => onToggleStatus(status)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                selectedStatuses.includes(status)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="flex text-sm font-medium text-gray-700">Sort by:</label>
        <div className="flex flex-wrap gap-2">
          {sortOptions.map((option) => (
            <button
              key={option.key}
              onClick={() => onSort(option.sortKey, option.order)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                sortKey === option.sortKey && sortOrder === option.order
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
