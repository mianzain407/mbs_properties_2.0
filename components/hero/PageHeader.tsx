import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  category: string;
  title: string;
  description: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export function PageHeader({
  category,
  title,
  description,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <div className="pt-28 pb-14 sm:pt-36 sm:pb-18 bg-gradient-to-b from-[#EFECE4] via-[#F4F1EA] to-[#F7F5EF] dark:from-[#06121D] dark:via-[#071522] dark:to-[#0B1F33] text-navy dark:text-ivory border-b border-black/[0.06] dark:border-gold/15 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-navy/60 dark:text-white/50 mb-5">
            <Link href="/" className="hover:text-gold-700 dark:hover:text-gold transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight className="w-3.5 h-3.5 text-gold-600 dark:text-gold/60" />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-gold-700 dark:hover:text-gold transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-navy/80 dark:text-white/80 font-medium">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="max-w-3xl">
          <span className="text-xs tracking-[0.2em] uppercase font-bold text-gold-700 dark:text-gold">
            {category}
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy dark:text-ivory font-manrope">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-700 dark:text-white/70 font-light leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

