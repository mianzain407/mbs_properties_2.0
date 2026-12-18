'use client';

import React from 'react';
import Link from 'next/link';
import { contactDetails, socialLinks } from '@/data/navigation';
import { SocialIcon } from '@/components/social/SocialLinks';

export function HomeBottomBar() {
  return (
    <footer className="w-full bg-[#080C14] text-white/90 border-t border-white/10 select-none z-30 shrink-0 text-[11px] sm:text-xs">
      <div className="max-w-[1920px] mx-auto px-3 sm:px-6 py-2 sm:py-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5">
        
        {/* Left: Authorized Partnership Status */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#C8A45D]/20 text-[#C8A45D] shrink-0">
            <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </span>
          <span className="font-bold uppercase tracking-[0.16em] text-[#C8A45D] text-[10px] sm:text-[11px] shrink-0">
            Authorized Partner:
          </span>
          <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-white/90 font-medium tracking-wide text-[10px] sm:text-[11px]">
            <li className="flex items-center gap-1.5 hover:text-white transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D] shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
              <span>ABS Developers</span>
            </li>
            <li className="flex items-center gap-1.5 hover:text-white transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D] shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
              <span>Urban City Lahore</span>
            </li>
            <li className="flex items-center gap-1.5 hover:text-white transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D] shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
              <span>Etihad Town</span>
            </li>
          </ul>
        </div>

        {/* Center / Right: Direct Verified Contact Lines & Company Socials */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-white/80">
          <div className="flex items-center gap-1.5">
            <span className="text-[#C8A45D] font-semibold text-[10px] uppercase tracking-wider">Company:</span>
            <a
              href={`tel:${contactDetails.companyMobile}`}
              className="hover:text-[#C8A45D] transition-colors font-mono tracking-tight"
            >
              {contactDetails.companyMobileDisplay}
            </a>
          </div>

          <span className="hidden md:inline text-white/30">|</span>

          <div className="flex items-center gap-1.5">
            <span className="text-[#C8A45D] font-semibold text-[10px] uppercase tracking-wider">Landline:</span>
            <a
              href={`tel:${contactDetails.landline.replace(/[^0-9]/g, '')}`}
              className="hover:text-[#C8A45D] transition-colors font-mono tracking-tight"
            >
              {contactDetails.landlineDisplay}
            </a>
          </div>

          <span className="hidden md:inline text-white/30">|</span>

          {/* Company Social Icons */}
          <div className="flex items-center gap-2">
            {socialLinks.map((item) => (
              <a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.ariaLabel}
                title={item.name}
                className="w-5 h-5 rounded-full flex items-center justify-center bg-white/10 hover:bg-[#C8A45D] text-white/80 hover:text-[#080C14] transition-all duration-200"
              >
                <SocialIcon platform={item.platform} className="w-2.5 h-2.5" />
              </a>
            ))}
          </div>

          <span className="hidden lg:inline text-white/30">|</span>

          <a
            href={`https://wa.me/${contactDetails.companyWhatsapp}?text=Hello%20MBS%20Properties,%20I%20would%20like%20to%20inquire%20about%20your%20authorized%20projects.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#25D366] hover:text-[#2fe671] transition-colors font-semibold"
          >
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            WhatsApp
          </a>

          <span className="hidden lg:inline text-white/30">|</span>

          <Link
            href="/inventory"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#C8A45D]/15 hover:bg-[#C8A45D] text-[#C8A45D] hover:text-[#080C14] border border-[#C8A45D]/50 font-bold uppercase tracking-wider text-[10px] transition-colors"
          >
            Live Inventory
          </Link>
        </div>

      </div>
    </footer>
  );
}
