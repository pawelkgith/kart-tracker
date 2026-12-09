import type { ReactNode } from "react";

export type SortOrder = 'ASC' | 'DESC';

export interface Column<T> {
  readonly key: string;
  readonly header: string;
  readonly sortable?: boolean;
  readonly align?: 'left' | 'right' | 'center';
  readonly render: (row: T) => ReactNode;
}

export interface DataTableProps<T> {
  readonly columns: Column<T>[];
  readonly data: T[];
  readonly rowKey: (row: T) => string | number;
  readonly sortBy?: string;
  readonly order?: SortOrder;
  readonly onSort?: (key: string) => void;
  readonly onRowClick?: (row: T) => void;
  readonly isLoading?: boolean;
  readonly emptyMessage?: string;
}

export function DataTable<T>({
  columns,
  data,
  rowKey,
  sortBy,
  order,
  onSort,
  onRowClick,
  isLoading=false,
  emptyMessage='No data available.'
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-surface shadow-lg shadow-black/25">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-elevated/70 text-xs uppercase tracking-wider text-muted">
            {columns.map((col) => {
              const isSorted = sortBy === col.key;
              const alignClass =
                col.align === 'right'
                  ? 'text-right'
                  : col.align === 'center'
                    ? 'text-center'
                    : 'text-left';
                return (
                  <th
                    key={col.key}
                    onClick={() => col.sortable && onSort?.(col.key)}
                    className={`px-5 py-3.5 font-mono font-medium select-none ${alignClass} ${
                      col.sortable
                        ? 'cursor-pointer transition-colors hover:text-foreground'
                        : ''
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {col.header}
                      {col.sortable && (
                        <span 
                          className={
                            isSorted ? 'text-primary' : 'text-muted-foreground'
                          }
                        >
                          {isSorted ? (order === 'ASC' ? "↑" : "↓") : "↕"}
                        </span>
                      )}
                    </span>
                  </th>
                );
            })}
          </tr>
        </thead>

        <tbody className="divide-y divide-background/60">
            {isLoading ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-5 py-12 text-center text-sm text-muted"
                >
                  Loading data...
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-5 py-12 text-center text-sm text-muted"
                >
                  {emptyMessage}
                </td>
              </tr>  
            ) : (
              data.map((row) => (
                <tr
                  key={rowKey(row)}
                  onClick={() => onRowClick?.(row)}
                  className={`transition-colors ${
                    onRowClick
                      ? 'cursor-pointer hover:bg-surface-hover'
                      : 'hover:bg-surfce-hover/50'
                  }`}
                >
                  {columns.map((col) => {
                    const alignClass =
                      col.align === 'right'
                        ? 'text-right'
                        : col.align === 'center'
                          ? 'text-center'
                          : 'text-left';
                    
                    return (
                      <td
                        key={col.key}
                        className={`px-5 py-4 text-foreground-secondary ${alignClass}`}
                      >
                        {col.render(row)}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
        </tbody>
      </table>
    </div>
  );
}