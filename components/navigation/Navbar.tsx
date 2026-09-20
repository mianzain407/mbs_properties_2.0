'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ArrowUpRight } from 'lucide-react';
import { primaryNavLinks, contactDetails } from '@/data/navigation';
import { MBSBrandLogo } from './MBSBrandLogo';
import { ThemeToggle } from './ThemeToggle';
import { MobileMenu } from './MobileMenu';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter out redundant 'Home' link on desktop — brand logo serves as primary anchor to '/'
  const desktopNavLinks = primaryNavLinks.filter((link) => link.href !== '/');

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-2.5 sm:py-3 bg-[#F7F5EF]/95 dark:bg-[#07131F]/95 backdrop-blur-xl shadow-[0_4px_24px_rgba(11,31,51,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)] border-b border-black/[0.06] dark:border-gold/15'
            : 'py-4 sm:py-5 bg-[#F7F5EF]/90 dark:bg-[#07131F]/90 backdrop-blur-md border-b border-black/[0.04] dark:border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Left: Brand Identity & Architectural Micro-Lockup */}
            <div className="flex items-center gap-3.5 lg:gap-5 shrink-0">
              <MBSBrandLogo
                variant="header"
                className="shrink-0"
              />

              {/* Architectural Micro-Lockup: Authorized Partner (Visible on wide screens without crowding) */}
              <div className="hidden 2xl:flex items-center pl-4 border-l border-black/10 dark:border-white/15">
                <div className="flex flex-col leading-tight">
                  <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-gold">
                    Authorized Partner
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.1em] text-navy/70 dark:text-ivory/70 font-semibold">
                    ABS Developers
                  </span>
                </div>
              </div>
            </div>

            {/* Center: Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-5 xl:space-x-7">
              {desktopNavLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative text-[13px] tracking-[0.06em] uppercase font-medium transition-colors duration-200 py-1.5 group ${
                      isActive
                        ? 'text-navy dark:text-gold font-semibold'
                        : 'text-navy/75 hover:text-navy dark:text-ivory/75 dark:hover:text-gold'
                    }`}
                  >
                    <span>{link.label}</span>
                    {/* Active / Hover Line Indicator */}
                    <span
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent rounded-full transition-all duration-300 ${
                        isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-3/4 group-hover:opacity-100'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right: Desktop Action Center */}
            <div className="hidden lg:flex items-center space-x-3 shrink-0">
              {/* Day/Night Theme Toggle */}
              <ThemeToggle />

              {/* WhatsApp Direct Concierge — Official Standard WhatsApp Icon */}
              <a
                href={`https://wa.me/${contactDetails.whatsappNumber}?text=Hello%20MBS%20Properties,%20I%20would%20like%20to%20consult%20with%20an%20investment%20advisor.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 shrink-0"
                title="Direct WhatsApp Consultation"
                aria-label="Direct WhatsApp Consultation"
              >
                <svg
                  className="w-5 h-5 fill-white"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.8 14.18c-.24.67-1.39 1.27-1.92 1.35-.49.07-1.12.1-3.23-.77-2.69-1.11-4.41-3.85-4.54-4.03-.13-.18-1.09-1.45-1.09-2.76 0-1.31.69-1.96.94-2.22.25-.26.54-.33.72-.33.18 0 .36.01.52.01.17 0 .39-.06.61.47.23.55.78 1.9.85 2.04.07.14.11.3.02.48-.09.18-.14.29-.27.45-.13.16-.28.35-.4.47-.13.13-.27.28-.12.54.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.13.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.6-.14.25.09 1.57.74 1.84.88.27.13.45.2.52.31.07.11.07.65-.17 1.32z" />
                </svg>
              </a>

              {/* Signature Private Mandate CTA Button */}
              <Link
                href="/contact"
                className="relative inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 rounded bg-gradient-to-r from-gold-500 via-gold to-gold-400 text-navy-950 font-bold text-xs uppercase tracking-[0.14em] shadow-[0_2px_12px_rgba(200,164,93,0.25)] hover:shadow-[0_4px_20px_rgba(200,164,93,0.4)] hover:brightness-105 transition-all duration-300 group"
              >
                <span>Private Mandate</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Mobile Actions: Theme Toggle + Menu Button */}
            <div className="flex lg:hidden items-center space-x-2.5">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open mobile navigation menu"
                className="w-10 h-10 rounded border border-black/10 dark:border-gold/30 flex items-center justify-center text-navy dark:text-ivory hover:border-gold hover:text-gold transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Luxury Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}

