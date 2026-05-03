import { useState, useMemo, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  toggleProductStatus,
  deleteProduct,
} from '../../store/slices/productsSlice';
import { useDebounce, usePagination, useSort } from '../../hooks';
import { getCategories } from '../../utils/dashboardUtils';
import { EntityHeader } from '../../components/EntityHeader';
import { ProductsFilters } from '../../components/Products/ProductsFilters';
import { ResultsInfo } from '../../components/ResultsInfo';
import { ProductsTable } from '../../components/Products/ProductsTable';
import { ProductsMobileGrid } from '../../components/Products/ProductsMobileGrid';
import { ProductsPagination } from '../../components/Products/ProductsPagination';

export default function ProductsList() {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);
  const loading = useAppSelector((state) => state.products.loading);

  // State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<('active' | 'inactive')[]>([
    'active',
  ]);
  const [sortKey, setSortKey] = useState<'price' | 'updatedAt' | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);

  // Debounce search
  const debouncedSearch = useDebounce(searchTerm, 300);

  // Get categories for filter
  const categories = useMemo(() => getCategories(products), [products]);

  const searchFiltered = useMemo(() => {
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(debouncedSearch.toLowerCase()) &&
        (selectedCategories.length === 0 ||
          selectedCategories.includes(p.category)) &&
        selectedStatuses.includes(p.status)
    );
  }, [products, debouncedSearch, selectedCategories, selectedStatuses]);

  const { sortedData: sortedProducts } = useSort(
    searchFiltered,
    sortKey,
    sortOrder
  );

  const {
    paginatedData: pageProducts,
    currentPage,
    totalPages,
    goToPage,
  } = usePagination(sortedProducts, 10);

  const toggleCategory = useCallback((category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
    goToPage(1);
  }, [goToPage]);

  const toggleStatus = useCallback((status: 'active' | 'inactive') => {
    setSelectedStatuses((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
    goToPage(1);
  }, [goToPage]);

  const handleSort = useCallback(
    (key: 'price' | 'updatedAt' | null, order: 'asc' | 'desc') => {
      if (sortKey === key && sortOrder === order) {
        setSortKey(null);
        setSortOrder(null);
      } else {
        setSortKey(key);
        setSortOrder(order);
      }
    },
    [sortKey, sortOrder]
  );

  const handleToggleStatus = (id: string) => {
    dispatch(toggleProductStatus(id));
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  if (loading && products.length === 0) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-4 sm:space-y-6">
      <EntityHeader
        title="Products"
        itemCount={products.length}
        newItemLink="/products/new"
        newItemLabel="+ New Product"
      />

      <ProductsFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategories={selectedCategories}
        onToggleCategory={toggleCategory}
        categories={categories}
        selectedStatuses={selectedStatuses}
        onToggleStatus={toggleStatus}
        sortKey={sortKey}
        sortOrder={sortOrder}
        onSort={handleSort}
      />

      <ResultsInfo
        itemCount={searchFiltered.length}
        itemLabel="products"
        currentPage={currentPage}
        totalPages={totalPages}
      />

      <ProductsTable
        products={pageProducts}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDelete}
      />

      <ProductsMobileGrid
        products={pageProducts}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDelete}
      />

      <ProductsPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onGoToPage={goToPage}
      />
    </div>
  );
}
