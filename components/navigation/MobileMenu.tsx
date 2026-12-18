'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Phone, MessageSquare, Mail } from 'lucide-react';
import { primaryNavLinks, contactDetails } from '@/data/navigation';
import { MBSBrandLogo } from './MBSBrandLogo';
import { SocialLinks } from '../social/SocialLinks';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-[#060F1A]/95 backdrop-blur-2xl text-white flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
        >
          {/* Header Row */}
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div className="flex flex-col">
              <MBSBrandLogo variant="mobile" forceDark={true} />
              <div className="mt-2">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#C8A45D] font-bold block mb-1">
                  Authorized Partner:
                </span>
                <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-white/85 font-medium">
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D] shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                    <span>ABS Developers</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D] shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                    <span>Urban City Lahore</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D] shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                    <span>Etihad Town</span>
                  </li>
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="w-11 h-11 border border-white/20 flex items-center justify-center text-white hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="my-auto py-8 flex flex-col space-y-3">
            {primaryNavLinks.map((link, idx) => {
              const isActive = pathname === link.href;
              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.35 }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`group flex items-center justify-between py-2 text-2xl sm:text-4xl font-black uppercase tracking-wider transition-colors ${
                      isActive ? 'text-[#C8A45D]' : 'text-white hover:text-[#C8A45D]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      className={`w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                        isActive ? 'text-[#C8A45D]' : 'text-white/60 group-hover:text-[#C8A45D]'
                      }`}
                    />
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Footer Callouts & CTAs */}
          <div className="pt-6 border-t border-white/10 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="tel:03207000699"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-[#0b1f33] border border-[#C8A45D]/60 text-white hover:text-[#C8A45D] font-black text-xs tracking-[0.18em] uppercase transition-colors shadow-md rounded-md sm:rounded-lg"
              >
                <Phone className="w-4 h-4 text-[#C8A45D]" />
                <span>Call Now: 0320 7000699</span>
              </a>
              <a
                href={`https://wa.me/${contactDetails.companyWhatsapp}?text=Hello%20MBS%20Properties,%20I%20would%20like%20to%20consult%20on%20your%20portfolio.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 border border-[#C8A45D] text-[#C8A45D] hover:bg-[#C8A45D]/10 font-bold text-xs tracking-[0.2em] uppercase transition-colors rounded-md sm:rounded-lg"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Direct</span>
              </a>
            </div>

            <div className="pt-2 text-xs text-white/60 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">
                  {contactDetails.founderAndCeo} — {contactDetails.founderTitle}
                </span>
                <span className="text-[10px] text-[#C8A45D]">
                  {contactDetails.founderMembership}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">
                  {contactDetails.partnerName} ({contactDetails.partnerTitle})
                </span>
                <a href={`tel:${contactDetails.partnerPhonePrimary}`} className="text-[#C8A45D] font-mono text-[11px] hover:underline flex items-center gap-1">
                  <Phone className="w-3 h-3 text-[#C8A45D]" />
                  <span>{contactDetails.partnerPhoneDisplay}</span>
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-between text-[11px] pt-1 border-t border-white/10 gap-2">
                <div className="flex items-center gap-4 font-mono text-white/70">
                  <span>Line: {contactDetails.companyMobileDisplay}</span>
                  <span>Tel: {contactDetails.landlineDisplay}</span>
                </div>
                <a href={`mailto:${contactDetails.email}`} className="flex items-center gap-1 hover:text-[#C8A45D]">
                  <Mail className="w-3 h-3 text-[#C8A45D]" />
                  <span>{contactDetails.email}</span>
                </a>
              </div>

              {/* Mobile Social Links */}
              <div className="pt-2 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-white/50 font-medium">
                  Official Channels
                </span>
                <SocialLinks variant="footer" className="scale-90 origin-right" />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
