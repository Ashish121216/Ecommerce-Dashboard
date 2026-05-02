import { useMemo } from 'react';
import { Product } from '../types';

export type SortKey = 'name' | 'price' | 'rating' | 'stock' | 'updatedAt';
export type SortOrder = 'asc' | 'desc' | null;

export interface UseSortResult {
  sortedData: Product[];
}

/**
 * Custom hook for sorting products
 * Supports sorting by multiple fields
 */
export const useSort = (
  data: Product[],
  sortKey: SortKey | null = null,
  sortOrder: SortOrder
): UseSortResult => {
  const sortedData = useMemo(() => {
    if (!sortKey) return data;

    const sorted = [...data].sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortOrder === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      // Handle number comparisons
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
      }

      return 0;
    });

    return sorted;
  }, [data, sortKey, sortOrder]);

  return { sortedData };
};
