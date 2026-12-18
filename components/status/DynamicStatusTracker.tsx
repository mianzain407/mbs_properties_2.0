import React from 'react';
import { Radio } from 'lucide-react';
import {
  fetchProjectStatuses,
  resolveBadgeColor,
  STATUS_COLOR_STYLES,
  type StatusGroupKey,
} from '@/lib/project-statuses';

interface DynamicStatusTrackerProps {
  groupKey: StatusGroupKey;
  eyebrow?: string;
  heading: string;
  subtitle?: string;
  darkSurface?: boolean;
  className?: string;
}

export async function DynamicStatusTracker({
  groupKey,
  eyebrow = 'Live Development & Booking Status',
  heading,
  subtitle,
  darkSurface = false,
  className = '',
}: DynamicStatusTrackerProps) {
  const items = await fetchProjectStatuses(groupKey);

  if (!items.length) return null;

  const gridColsClass =
    items.length === 3
      ? 'grid-cols-1 md:grid-cols-3'
      : 'grid-cols-1 md:grid-cols-2';

  return (
    <section
      className={`rounded-3xl overflow-hidden border transition-colors ${
        darkSurface
          ? 'bg-[#081524] border-white/12 text-white shadow-xl'
          : 'bg-white dark:bg-[#0B1F33] border-gold/30 text-navy dark:text-white shadow-lg'
      } ${className}`}
    >
      {/* Header Bar */}
      <div
        className={`px-5 sm:px-8 py-5 sm:py-6 border-b flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
          darkSurface
            ? 'bg-gradient-to-r from-[#071320] to-[#0D2238] border-white/10'
            : 'bg-gradient-to-r from-[#071422] via-[#0B1F33] to-[#0E2942] border-gold/25 text-white'
        }`}
      >
        <div>
          <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-bold text-gold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-white mt-1 font-manrope">
            {heading}
          </h2>
          {subtitle && (
            <p className="text-xs text-white/70 mt-1 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        <span className="inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1 rounded-full bg-white/8 border border-white/15 text-[10px] font-bold uppercase tracking-wider text-gold shrink-0">
          <Radio className="w-3 h-3 text-emerald-400" />
          <span>Live Verified Status</span>
        </span>
      </div>

      {/* Crisp Name -> Status Grid (Responsive for Mobile & Desktop) */}
      <div className="p-4 sm:p-6 lg:p-8">
        <div className={`grid ${gridColsClass} gap-3 sm:gap-4`}>
          {items.map((item) => {
            const colorKey = resolveBadgeColor(item.badge_color);
            const style = STATUS_COLOR_STYLES[colorKey];

            return (
              <div
                key={item.item_key}
                className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border transition-all ${
                  darkSurface
                    ? 'bg-white/[0.03] border-white/10 hover:border-gold/40'
                    : 'bg-neutral-50 dark:bg-[#071422]/75 border-black/8 dark:border-white/10 hover:border-gold/45'
                }`}
              >
                <span
                  className={`font-bold text-sm sm:text-[15px] tracking-tight ${
                    darkSurface ? 'text-white' : 'text-navy dark:text-white'
                  }`}
                >
                  {item.display_name}
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold tracking-wide shrink-0 ${style.pillClass}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.dotClass}`} />
                  <span>{item.status_label}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
