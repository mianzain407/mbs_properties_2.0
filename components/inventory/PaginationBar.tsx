import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationBarProps {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  loading?: boolean;
  onPageChange: (nextPage: number) => void;
}

function buildPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }

  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p++) {
    pages.push(p);
  }
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

/**
 * Reusable accessible pagination controls showing range summary ("Showing 1-20 of 85")
 * and Prev / page pills / Next buttons.
 */
export function PaginationBar({
  page,
  pageSize,
  totalCount,
  totalPages,
  loading = false,
  onPageChange,
}: PaginationBarProps) {
  if (totalCount === 0) return null;

  const startItem = (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalCount);
  const pageNumbers = buildPageNumbers(page, totalPages);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
      <p className="text-xs text-neutral-600 dark:text-white/70 font-mono">
        Showing <strong className="text-navy dark:text-gold">{startItem}–{endItem}</strong> of{' '}
        <strong className="text-navy dark:text-gold">{totalCount}</strong> properties ({pageSize} per page)
      </p>

      {totalPages > 1 && (
        <nav aria-label="Inventory pagination" className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={loading || page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-black/5 dark:bg-white/10 hover:bg-gold hover:text-navy-950 text-xs font-bold text-navy dark:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          {pageNumbers.map((entry, idx) =>
            entry === 'ellipsis' ? (
              <span key={`e-${idx}`} className="px-2 text-xs text-neutral-400">
                ...
              </span>
            ) : (
              <button
                key={entry}
                type="button"
                disabled={loading}
                onClick={() => onPageChange(entry)}
                aria-current={entry === page ? 'page' : undefined}
                className={`min-w-[36px] h-9 px-2.5 rounded-xl text-xs font-extrabold transition-colors ${
                  entry === page
                    ? 'bg-gold text-navy-950 shadow-sm'
                    : 'bg-black/[0.04] dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/15 text-navy dark:text-white/85'
                }`}
              >
                {entry}
              </button>
            )
          )}

          <button
            type="button"
            disabled={loading || page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-black/5 dark:bg-white/10 hover:bg-gold hover:text-navy-950 text-xs font-bold text-navy dark:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </nav>
      )}
    </div>
  );
}
