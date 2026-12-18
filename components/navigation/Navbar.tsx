'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone } from 'lucide-react';
import { contactDetails } from '@/data/navigation';
import { MobileMenu } from './MobileMenu';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Clean White Header with Official MBS Logo */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-black/10 shadow-xs">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-8 py-2 sm:py-2.5">
          <div className="grid grid-cols-3 items-center">
            
            {/* Left Column: Clean Hamburger Menu Button */}
            <div className="flex items-center justify-start">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open Navigation Menu"
                className="group flex items-center gap-2 sm:gap-3 text-[#111111] hover:text-[#C8A45D] transition-colors p-1"
              >
                {/* 3 Clean Horizontal Lines */}
                <div className="flex flex-col gap-1.5 w-6">
                  <span className="w-6 h-[2px] bg-[#111111] group-hover:bg-[#C8A45D] transition-colors" />
                  <span className="w-6 h-[2px] bg-[#111111] group-hover:bg-[#C8A45D] transition-colors" />
                  <span className="w-4 h-[2px] bg-[#111111] group-hover:bg-[#C8A45D] transition-colors" />
                </div>
                <span className="hidden sm:inline text-[11px] font-bold uppercase tracking-[0.2em] text-[#111111] group-hover:text-[#C8A45D]">
                  Menu
                </span>
              </button>
            </div>

            {/* Center Column: Official MBS Brand Logo */}
            <div className="flex items-center justify-center">
              <Link href="/" className="group flex items-center justify-center select-none" aria-label="MBS Properties Home">
                <Image
                  src="/brand/mbs-logo-navy.png"
                  alt="MBS Properties - Real Estate • Investment • Advisory"
                  width={280}
                  height={110}
                  priority
                  className="h-10 sm:h-13 md:h-14 w-auto max-w-[145px] sm:max-w-[240px] md:max-w-[260px] object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-xs"
                />
              </Link>
            </div>

            {/* Right Column: Call Now & WhatsApp Action Buttons */}
            <div className="flex items-center justify-end gap-2 sm:gap-3">
              {/* WhatsApp direct icon */}
              <a
                href={`https://wa.me/${contactDetails.companyWhatsapp}?text=Hello%20MBS%20Properties,%20I%20would%20like%20to%20consult%20on%20your%20portfolio.`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex w-9 h-9 items-center justify-center bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-full transition-all shadow-xs"
                title="WhatsApp Direct Consultation"
                aria-label="WhatsApp Direct Consultation"
              >
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.8 14.18c-.24.67-1.39 1.27-1.92 1.35-.49.07-1.12.1-3.23-.77-2.69-1.11-4.41-3.85-4.54-4.03-.13-.18-1.09-1.45-1.09-2.76 0-1.31.69-1.96.94-2.22.25-.26.54-.33.72-.33.18 0 .36.01.52.01.17 0 .39-.06.61.47.23.55.78 1.9.85 2.04.07.14.11.3.02.48-.09.18-.14.29-.27.45-.13.16-.28.35-.4.47-.13.13-.27.28-.12.54.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.13.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.6-.14.25.09 1.57.74 1.84.88.27.13.45.2.52.31.07.11.07.65-.17 1.32z" />
                </svg>
              </a>

              {/* CALL NOW! Button (Desktop & Mobile) - Direct Call to 03207000699 */}
              <a
                href="tel:03207000699"
                className="px-3 sm:px-6 py-2 sm:py-2.5 bg-[#0b1f33] hover:bg-[#C8A45D] text-white hover:text-[#0b1f33] text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.22em] transition-all duration-300 shadow-sm flex items-center gap-1.5 whitespace-nowrap rounded-md sm:rounded-lg border border-[#0b1f33] hover:border-[#C8A45D]"
                title="Call 03207000699"
                aria-label="Call Now 03207000699"
              >
                <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C8A45D] shrink-0" />
                <span>CALL NOW!</span>
              </a>
            </div>

          </div>
        </div>
      </header>

      {/* Spacer to push page down below the fixed navbar */}
      <div className="h-[68px] sm:h-[76px]" />

      {/* Full-Screen Luxury Drawer Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
