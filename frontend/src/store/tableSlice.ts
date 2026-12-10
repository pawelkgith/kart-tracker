import type { SortOrder } from '../components/ui/DataTable';

export interface TableSliceState<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
  sortBy: string;
  order: SortOrder;
  isLoading: boolean;
  error: string | null;
}

export interface TableQueryOverrides {
  limit?: number;
  offset?: number;
  sortBy?: string;
  order?: SortOrder;
}

export function createInitialTableState<T>(
  defaultSortBy = "id",
  defaultOrder: SortOrder = "ASC",
  defaultLimit = 10
): TableSliceState<T> {
  return {
    items: [],
    total: 0,
    limit: defaultLimit,
    offset: 0,
    sortBy: defaultSortBy,
    order: defaultOrder,
    isLoading: false,
    error: null
  };
}