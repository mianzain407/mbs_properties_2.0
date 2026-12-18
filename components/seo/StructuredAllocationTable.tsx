import React from 'react';
import Link from 'next/link';
import { MessageSquare, Table2 } from 'lucide-react';
import { contactDetails } from '@/data/navigation';

export interface AllocationTableRow {
  label: string;
  cells: string[];
  highlight?: boolean;
}

interface StructuredAllocationTableProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  columns: string[];
  rows: AllocationTableRow[];
  footnote?: string;
  whatsappContext?: string;
  darkSurface?: boolean;
}

/**
 * Semantic HTML breakdown table optimized for human clarity, Google featured snippets,
 * and AI answer-engine citation across developer hub pages.
 */
export function StructuredAllocationTable({
  eyebrow,
  title,
  subtitle,
  columns,
  rows,
  footnote,
  whatsappContext = 'Official Allocation Schedule Request',
  darkSurface = false,
}: StructuredAllocationTableProps) {
  return (
    <div
      className={`rounded-2xl border overflow-hidden shadow-lg ${
        darkSurface
          ? 'bg-[#0B1F33] border-gold/35 text-white'
          : 'bg-white dark:bg-[#0B1F33] border-black/10 dark:border-gold/30 text-navy dark:text-ivory'
      }`}
    >
      <div
        className={`px-5 sm:px-8 py-5 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          darkSurface ? 'border-white/10 bg-black/20' : 'border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-black/20'
        }`}
      >
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] font-bold text-gold mb-1">
            <Table2 className="w-3.5 h-3.5" />
            <span>{eyebrow}</span>
          </span>
          <h3 className="text-lg sm:text-2xl font-extrabold font-manrope">{title}</h3>
          <p
            className={`text-xs mt-1 max-w-2xl leading-relaxed ${
              darkSurface ? 'text-white/70' : 'text-neutral-600 dark:text-white/70'
            }`}
          >
            {subtitle}
          </p>
        </div>
        <a
          href={`https://wa.me/${contactDetails.whatsappNumber}?text=${encodeURIComponent(`Assalam-o-Alaikum MBS Properties, please share the latest official ${whatsappContext}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gold hover:bg-gold-400 text-navy-950 text-xs font-extrabold uppercase tracking-wider shrink-0 transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Request Rate Sheet</span>
        </a>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr
              className={`border-b text-[11px] uppercase tracking-wider font-bold ${
                darkSurface
                  ? 'bg-[#071526] border-white/10 text-gold'
                  : 'bg-neutral-50 dark:bg-[#071526] border-black/10 dark:border-white/10 text-gold-700 dark:text-gold'
              }`}
            >
              {columns.map((col) => (
                <th key={col} scope="col" className="px-4 sm:px-6 py-3.5 whitespace-nowrap">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/8 dark:divide-white/10">
            {rows.map((row) => (
              <tr
                key={row.label}
                className={
                  row.highlight
                    ? 'bg-gold/[0.08] dark:bg-gold/[0.1]'
                    : darkSurface
                      ? 'hover:bg-white/[0.03]'
                      : 'hover:bg-black/[0.02] dark:hover:bg-white/[0.03]'
                }
              >
                <th scope="row" className="px-4 sm:px-6 py-4 font-bold whitespace-nowrap">
                  <span>{row.label}</span>
                  {row.highlight && (
                    <span className="ml-2 inline-block px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-gold text-navy-950">
                      Priority
                    </span>
                  )}
                </th>
                {row.cells.map((cell, idx) => (
                  <td
                    key={idx}
                    className={`px-4 sm:px-6 py-4 leading-snug ${
                      darkSurface ? 'text-white/80' : 'text-neutral-700 dark:text-white/80'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        className={`px-5 sm:px-8 py-3.5 border-t flex flex-wrap items-center justify-between gap-2 text-[11px] ${
          darkSurface
            ? 'border-white/10 bg-black/25 text-white/60'
            : 'border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-black/20 text-neutral-500 dark:text-white/60'
        }`}
      >
        <span>
          {footnote ||
            'Official developer allotment schedules apply with zero hidden broker markups. Direct banking / RDA channels supported.'}
        </span>
        <Link href="/credentials" className="font-bold text-gold hover:underline">
          SECP 0357295 • FBR K023680 Verified →
        </Link>
      </div>
    </div>
  );
}
