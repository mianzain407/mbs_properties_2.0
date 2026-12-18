'use client';

import React from 'react';
import { contactDetails } from '@/data/navigation';

/**
 * Mobile-Only True Floating Action Button (FAB) for Instant WhatsApp Contact
 * Positioned at the standard bottom-right viewport location on mobile screens.
 */
export function MobileWhatsAppFAB() {
  const whatsappUrl = `https://wa.me/${contactDetails.companyWhatsapp}?text=Hello%20MBS%20Properties,%20I%20would%20like%20to%20consult%20on%20your%20portfolio.`;

  return (
    <aside
      aria-label="Direct WhatsApp Contact"
      className="fixed bottom-[20%] right-5 z-[99] sm:hidden print:hidden"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MBS Properties on WhatsApp"
        className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.4),0_0_24px_rgba(37,211,102,0.5)] border-2 border-white/50 active:scale-90 transition-transform duration-200 group"
      >
        {/* Glowing Animated Pulse Halo */}
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40 pointer-events-none"
          aria-hidden="true"
        />

        {/* WhatsApp Official Icon */}
        <svg
          className="w-7 h-7 fill-white drop-shadow-md transition-transform duration-200 group-hover:scale-110"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.8 14.18c-.24.67-1.39 1.27-1.92 1.35-.49.07-1.12.1-3.23-.77-2.69-1.11-4.41-3.85-4.54-4.03-.13-.18-1.09-1.45-1.09-2.76 0-1.31.69-1.96.94-2.22.25-.26.54-.33.72-.33.18 0 .36.01.52.01.17 0 .39-.06.61.47.23.55.78 1.9.85 2.04.07.14.11.3.02.48-.09.18-.14.29-.27.45-.13.16-.28.35-.4.47-.13.13-.27.28-.12.54.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.13.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.6-.14.25.09 1.57.74 1.84.88.27.13.45.2.52.31.07.11.07.65-.17 1.32z" />
        </svg>
      </a>
    </aside>
  );
}
