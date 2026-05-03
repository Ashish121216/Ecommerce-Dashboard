import { useMemo } from 'react';
import { Product } from '../types';

export interface FilterOptions {
  categories?: string[];
  statuses?: ('active' | 'inactive')[];
}

export interface UseFiltersResult {
  filteredData: Product[];
}

export const useFilters = (
  data: Product[],
  filters: FilterOptions
): UseFiltersResult => {
  const filteredData = useMemo(() => {
    return data.filter(item => {
      if (filters.categories && filters.categories.length > 0) {
        if (!filters.categories.includes(item.category)) {
          return false;
        }
      }

      if (filters.statuses && filters.statuses.length > 0) {
        if (!filters.statuses.includes(item.status)) {
          return false;
        }
      }

      return true;
    });
  }, [data, filters]);

  return { filteredData };
};
