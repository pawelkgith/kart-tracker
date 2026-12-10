import { Button } from './Button'

export interface PaginationProps {
  total: number;
  limit: number;
  offset: number;
  onPageChange: (newOffset: number) => void;
  onLimitChange?: (newLimit: number) => void;
  limitOptions?: number[];
}

export function Pagination({
  total,
  limit,
  offset,
  onPageChange,
  onLimitChange,
  limitOptions = [5, 10, 20, 50],
}: PaginationProps) {
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const from = total === 0 ? 0 : offset + 1;
  const to = Math.min(offset + limit, total);

  const canPrev = offset > 0;
  const canNext = offset + limit < total;

  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-surface px-5 py-3.5 shadow-md shadow-black/20">
      <div className="text-xs text-muted">
        Showing{' '}
        <span className="font-mono text-foreground">{from}</span>
        {"-"}
        <span className="font-mono text-foreground">{to}</span> of {' '}
        <span className="font-mono text-foreground">{total}</span> records
      </div>

      <div className="flex items-center gap-4">
        {onLimitChange && (
          <label className="flex items-center gap-2 text-xs text-muted">
            <span>Per page</span>
            <select
              value={limit}
              onChange={(e) => 
                onLimitChange(Number(e.target.value))
              }
              className="rounded-lg bg-elevated px-2.5 py-1.5 font-mono text-xs text-foreground outline-none focus:ring-2 focus:ring-primary/50"
            >
              {limitOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
        )}

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            disabled={!canPrev}
            onClick={() => onPageChange(Math.max(0, offset - limit))}
          >
            &lt;
          </Button>

          <span className="px-2 font-mono text-xs text-foreground-secondary">
            {currentPage} / {totalPages}
          </span>

          <Button
            variant="secondary"
            size="sm"
            disabled={!canNext}
            onClick={() => onPageChange(offset + limit)}
          >
            &gt;
          </Button>
        </div>
      </div>
    </div>
  );
}