'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface MBSBrandLogoProps {
  variant?: 'header' | 'footer' | 'mobile' | 'hero';
  forceDark?: boolean;
  forceLight?: boolean;
  className?: string;
  showPartnerSubtitle?: boolean;
}

export function MBSBrandLogo({
  variant = 'header',
  forceDark = false,
  forceLight = false,
  className = '',
  showPartnerSubtitle = false,
}: MBSBrandLogoProps) {
  // Dimensions optimized for razor-sharp legibility of 'MBS' monogram and 'PROPERTIES' wordmark
  const dimensions = {
    header: { width: 190, height: 56, imgClass: 'h-11 sm:h-12 w-auto' },
    footer: { width: 220, height: 66, imgClass: 'h-12 sm:h-14 w-auto' },
    mobile: { width: 170, height: 50, imgClass: 'h-10 sm:h-11 w-auto' },
    hero: { width: 240, height: 72, imgClass: 'h-14 sm:h-16 w-auto' },
  }[variant];

  // Determine CSS visibility classes to achieve instant zero-hydration-delay rendering:
  // - If forceDark: always show white logo
  // - If forceLight: always show navy logo
  // - Otherwise: navy logo on light mode (dark:hidden), white logo on dark mode (hidden dark:block)
  const navyClass = forceDark
    ? 'hidden'
    : forceLight
    ? 'block'
    : 'block dark:hidden';

  const whiteClass = forceDark
    ? 'block'
    : forceLight
    ? 'hidden'
    : 'hidden dark:block';

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3.5 transition-transform duration-300 hover:scale-[1.01] ${className}`}
      aria-label="MBS Properties - Home"
    >
      <div className="relative flex items-center">
        {/* Navy 3D Metallic Logo (for Light Backgrounds) */}
        <Image
          src="/brand/mbs-logo-navy.png"
          alt="MBS Properties - Real Estate • Investment • Advisory"
          width={dimensions.width}
          height={dimensions.height}
          priority={variant === 'header'}
          className={`${dimensions.imgClass} ${navyClass} object-contain drop-shadow-sm transition-opacity duration-200`}
        />

        {/* White 3D Metallic Logo (for Dark Backgrounds) */}
        <Image
          src="/brand/mbs-logo-white.png"
          alt="MBS Properties - Real Estate • Investment • Advisory"
          width={dimensions.width}
          height={dimensions.height}
          priority={variant === 'header'}
          className={`${dimensions.imgClass} ${whiteClass} object-contain drop-shadow-sm transition-opacity duration-200`}
        />
      </div>

      {showPartnerSubtitle && (
        <div className="hidden xl:flex flex-col pl-3.5 border-l border-gold/30">
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold">
            Authorized Partner
          </span>
          <span className="text-[9px] uppercase tracking-[0.14em] text-navy/70 dark:text-white/70 font-medium">
            ABS Developers
          </span>
        </div>
      )}
    </Link>
  );
}

