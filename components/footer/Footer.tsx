'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, ChevronRight, Mail, Phone, MapPin, Globe, MessageSquare } from 'lucide-react';
import { primaryNavLinks, contactDetails, legalCredentials } from '@/data/navigation';
import { MBSBrandLogo } from '../navigation/MBSBrandLogo';
import { SocialLinks } from '../social/SocialLinks';
import { LahoreOfficesInteractiveShowcase } from '../locations/LahoreOfficesInteractiveShowcase';

export function Footer() {
  const pathname = usePathname();

  // On the home page, only the full-screen hero mosaic is shown (no scroll, no footer)
  if (pathname === '/') return null;

  return (
    <footer className="bg-[#071522] text-ivory border-t border-gold/20 pt-16 sm:pt-20 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Banner with Official Logo */}
        <div className="pb-12 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <MBSBrandLogo variant="footer" forceDark={true} />
            <div className="sm:pl-4 sm:border-l border-white/15">
              <p className="text-xs uppercase tracking-[0.16em] text-gold font-semibold font-dmsans">
                {contactDetails.coreValues}
              </p>
              <p className="text-xs text-white/60 tracking-wider mt-0.5">
                {contactDetails.tagline}
              </p>
            </div>
          </div>

          {/* Core Values Badge */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded border border-white/10 text-white/70">
              <Shield className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>Trust First • Investment Second • Growth Third</span>
            </span>
          </div>
        </div>

        {/* 4-Column Layout */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Executive Leadership */}
          <div>
            <h3 className="text-xs tracking-wider text-gold font-semibold mb-4">
              Executive Leadership
            </h3>
            <div className="mb-3 space-y-3">
              <div>
                <p className="text-sm font-bold text-ivory">{contactDetails.founderAndCeo}</p>
                <p className="text-xs text-gold font-light">{contactDetails.founderTitle}</p>
                <ul className="mt-1.5 space-y-1 text-[11px] text-white/60">
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span>Member, Lahore Chamber of Commerce</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span>Member, Pakistan Youth Parliament</span>
                  </li>
                </ul>
              </div>
              <div className="pt-2 border-t border-white/10">
                <p className="text-sm font-bold text-ivory">{contactDetails.partnerName}</p>
                <p className="text-xs text-gold font-light">{contactDetails.partnerTitle} • {contactDetails.partnerPhoneDisplay}</p>
              </div>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-light">
              MBS Properties serves high-value Pakistani investors and Overseas Pakistanis with institutional real estate advisory, title verification, and vetted project allocations.
            </p>
            <div className="mt-4 pt-3 border-t border-white/10 text-xs text-white/50">
              <p className="text-[10px] text-white/40">
                Landline: {contactDetails.landlineDisplay} • WhatsApp: {contactDetails.companyWhatsappDisplay}
              </p>
            </div>
          </div>

          {/* Col 2: Navigation Links (hidden on mobile view) */}
          <div className="hidden md:block">
            <h3 className="text-xs tracking-wider text-gold font-semibold mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {primaryNavLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-white/70 hover:text-gold transition-colors font-light text-xs"
                  >
                    <ChevronRight className="w-3 h-3 text-gold/60 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Authorized Partners */}
          <div>
            <h3 className="text-xs tracking-wider text-gold font-semibold mb-4">
              Authorized Partners
            </h3>
            <div className="space-y-3.5 text-xs">
              <div className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                <div>
                  <p className="font-semibold text-ivory tracking-wide">ABS Developers</p>
                  <p className="text-white/70 text-[11px] mt-0.5">Pearl One Courtyard • Pearl One Tower • Burj Quaid</p>
                  <p className="text-gold/80 text-[10px] mt-0.5">Official Authorized Partner</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                <div>
                  <p className="font-semibold text-ivory tracking-wide">Urban City Lahore</p>
                  <p className="text-white/70 text-[11px] mt-0.5">Commercial Vista &amp; Smart City Master Plan</p>
                  <p className="text-gold/80 text-[10px] mt-0.5">Authorized Channel Partner</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                <div>
                  <p className="font-semibold text-ivory tracking-wide">Etihad Town</p>
                  <p className="text-white/70 text-[11px] mt-0.5">Phase 5 Priority • Phases 1, 2, 3, 4 &amp; 5</p>
                  <p className="text-gold/80 text-[10px] mt-0.5">Authorized Channel Partner</p>
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Direct Contact */}
          <div>
            <h3 className="text-xs tracking-wider text-gold font-semibold mb-4">
              Direct Contact
            </h3>
            <div className="space-y-3 text-xs text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span className="text-white/70 leading-relaxed">
                  {contactDetails.location}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <a
                    href={`tel:${contactDetails.companyMobile}`}
                    className="hover:text-gold transition-colors font-mono leading-none"
                  >
                    Mobile: {contactDetails.companyMobileDisplay}
                  </a>
                  <a
                    href="tel:04236438442"
                    className="hover:text-gold transition-colors font-mono leading-none text-white/60"
                  >
                    Landline: {contactDetails.landlineDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0 translate-y-[0.5px]" />
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="hover:text-gold transition-colors leading-none"
                >
                  {contactDetails.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-gold shrink-0 translate-y-[0.5px]" />
                <a
                  href={contactDetails.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors font-mono leading-none"
                >
                  {contactDetails.website}
                </a>
              </div>
            </div>

            {/* Official Social Media Channels */}
            <div className="mt-5 pt-4 border-t border-white/10">
              <p className="text-[11px] uppercase tracking-wider text-gold font-semibold mb-2.5">
                Official Media Channels
              </p>
              <SocialLinks variant="footer" />
            </div>

            <div className="mt-5">
              <a
                href={`https://wa.me/${contactDetails.companyWhatsapp}?text=Hello%20MBS%20Properties,%20I%20would%20like%20to%20consult%20on%20your%20portfolio.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 text-xs font-bold tracking-wider rounded bg-gold text-navy-950 hover:bg-gold-400 transition-colors shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Direct Liaison</span>
              </a>
            </div>
          </div>
        </div>

        {/* Strategic Locations Interactive Lahore Map (Mobile & Desktop) */}
        <div className="pb-12">
          <LahoreOfficesInteractiveShowcase compact={true} />
        </div>

        {/* Concise Trust & Compliance Bullets */}
        <div className="pt-8 border-t border-white/10">
          <ul className="space-y-2 text-xs text-white/65 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
              <span>
                <strong className="text-white/90">{legalCredentials.legalEntityName}</strong> — SECP Incorporated (CUIN: <span className="text-gold font-mono">{legalCredentials.secpCuin}</span>) &bull; FBR NTN &amp; DNFBP AML/CFT Registered Broker (<span className="text-gold font-mono">{legalCredentials.fbrNtn}</span>).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
              <span>
                <strong className="text-white/90">Authorized Partner:</strong> Official representation for ABS Developers, Etihad Town (Phases 1–5, Priority Phase 5) &amp; Urban City Lahore across 4 Lahore offices.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
              <span>
                <strong className="text-white/90">Safe Direct-to-Developer Protocol:</strong> Verified documentation, official developer receipts &amp; SBP/RDA compliant banking channels.
              </span>
            </li>
          </ul>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <p>&copy; {new Date().getFullYear()} {legalCredentials.legalEntityName}. All Rights Reserved.</p>
            <span className="hidden sm:inline text-white/20">&bull;</span>
            <SocialLinks variant="footer" className="scale-90 origin-left" />
          </div>
          <div className="flex flex-wrap items-center sm:justify-end gap-x-5 gap-y-2">
            <Link href="/credentials" className="hover:text-gold transition-colors text-gold/80 font-medium">
              SECP &amp; FBR Verification
            </Link>
            <Link href="/etihad-town" className="hover:text-gold transition-colors">
              Etihad Town
            </Link>
            <Link href="/urban-city-lahore" className="hover:text-gold transition-colors">
              Urban City Lahore
            </Link>
            <Link href="/about" className="hover:text-gold transition-colors">
              About Firm
            </Link>
            <Link href="/contact" className="hover:text-gold transition-colors">
              Contact Desk
            </Link>
            <Link href="/privacy-policy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
