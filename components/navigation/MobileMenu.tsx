'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Phone, MessageSquare, Mail } from 'lucide-react';
import { primaryNavLinks, contactDetails } from '@/data/navigation';
import { ThemeToggle } from './ThemeToggle';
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
          className="fixed inset-0 z-50 bg-navy-950/98 backdrop-blur-xl text-ivory flex flex-col justify-between p-6 sm:p-8 overflow-y-auto"
        >
          {/* Header Row */}
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div className="flex flex-col">
              <MBSBrandLogo variant="mobile" forceDark={true} />
              <span className="text-[10px] uppercase tracking-[0.18em] text-gold font-semibold mt-1">
                {contactDetails.partnerStatus}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <ThemeToggle className="text-ivory border-white/20" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-ivory hover:border-gold hover:text-gold transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="my-auto py-6 flex flex-col space-y-3">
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
                    className={`group flex items-center justify-between py-2 text-2xl sm:text-3xl font-light tracking-tight transition-colors ${
                      isActive ? 'text-gold font-normal' : 'text-ivory/80 hover:text-ivory'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      className={`w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                        isActive ? 'text-gold' : 'text-white/30 group-hover:text-gold'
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
              <Link
                href="/projects"
                onClick={onClose}
                className="w-full text-center py-3 px-4 rounded bg-gold text-navy-950 font-semibold text-xs tracking-wider uppercase hover:bg-gold-400 transition-colors"
              >
                Explore Opportunities
              </Link>
              <a
                href={`https://wa.me/${contactDetails.whatsappNumber}?text=Hello%20Zulnurain%20Mustafa,%20I%20would%20like%20to%20consult%20on%20MBS%20Properties%20portfolio.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded border border-gold/40 text-gold hover:bg-gold/10 font-semibold text-xs tracking-wider uppercase transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Direct
              </a>
            </div>

            <div className="pt-2 text-xs text-white/60 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white/90 font-medium">
                  {contactDetails.founderAndCeo} ({contactDetails.founderTitle})
                </span>
                <a href={`tel:${contactDetails.phonePrimary}`} className="text-gold font-mono text-[11px] hover:underline flex items-center gap-1">
                  <Phone className="w-3 h-3 text-gold" />
                  <span>{contactDetails.phoneDisplay}</span>
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/90 font-medium">
                  {contactDetails.partnerName} ({contactDetails.partnerTitle})
                </span>
                <a href={`tel:${contactDetails.partnerPhonePrimary}`} className="text-gold font-mono text-[11px] hover:underline flex items-center gap-1">
                  <Phone className="w-3 h-3 text-gold" />
                  <span>{contactDetails.partnerPhoneDisplay}</span>
                </a>
              </div>
              <div className="flex items-center justify-between text-[11px] pt-1 border-t border-white/10">
                <a href={`mailto:${contactDetails.email}`} className="flex items-center gap-1 hover:text-gold">
                  <Mail className="w-3 h-3 text-gold" />
                  <span>{contactDetails.email}</span>
                </a>
                <span className="text-gold">{contactDetails.location}</span>
              </div>

              {/* Mobile Social Links */}
              <div className="pt-2 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-white/50 font-medium">
                  Follow Our Media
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
