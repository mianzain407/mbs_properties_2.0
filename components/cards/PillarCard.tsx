import React from 'react';
import { ShieldCheck, TrendingUp, Compass } from 'lucide-react';

interface PillarCardProps {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  iconType: 'shield' | 'compass' | 'trending';
}

export function PillarCard({
  number,
  title,
  subtitle,
  description,
  points,
  iconType,
}: PillarCardProps) {
  const Icon =
    iconType === 'shield'
      ? ShieldCheck
      : iconType === 'compass'
      ? Compass
      : TrendingUp;

  return (
    <div className="relative p-8 rounded-sm bg-white dark:bg-navy-900/90 border border-black/8 dark:border-white/10 hover:border-gold/50 dark:hover:border-gold/50 transition-all duration-300 shadow-sm flex flex-col justify-between">
      {/* Top Numerics & Icon */}
      <div>
        <div className="flex items-center justify-between pb-6 border-b border-black/5 dark:border-white/5">
          <span className="text-3xl font-light text-gold/70 dark:text-gold font-serif">
            {number}
          </span>
          <div className="w-10 h-10 rounded-full border border-gold/30 bg-gold/5 flex items-center justify-center text-gold">
            <Icon className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-6">
          <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-gold dark:text-gold-300">
            {subtitle}
          </span>
          <h3 className="mt-1 text-2xl font-bold tracking-tight text-navy dark:text-ivory">
            {title}
          </h3>
          <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-light">
            {description}
          </p>
        </div>
      </div>

      {/* Structured Checkpoints */}
      <div className="mt-6 pt-6 border-t border-black/5 dark:border-white/5 space-y-2.5">
        {points.map((pt, idx) => (
          <div key={idx} className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300">
            <div className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5" />
            <span className="leading-snug">{pt}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
