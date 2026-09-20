'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, ChevronRight, Mail, Phone, MapPin, Globe, Award, MessageSquare } from 'lucide-react';
import { primaryNavLinks, contactDetails } from '@/data/navigation';
import { MBSBrandLogo } from '../navigation/MBSBrandLogo';
import { SocialLinks } from '../social/SocialLinks';

export function Footer() {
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

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded border border-gold/40 bg-gold/10 text-gold font-medium">
              <Award className="w-3.5 h-3.5 text-gold" />
              <span>{contactDetails.partnerStatus}</span>
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded border border-white/10 text-white/70">
              <Shield className="w-3.5 h-3.5 text-gold" />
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
            <div className="mb-3 space-y-2">
              <div>
                <p className="text-sm font-bold text-ivory">{contactDetails.founderAndCeo}</p>
                <p className="text-xs text-gold font-light">{contactDetails.founderTitle} • {contactDetails.phoneDisplay}</p>
              </div>
              <div>
                <p className="text-sm font-bold text-ivory">{contactDetails.partnerName}</p>
                <p className="text-xs text-gold font-light">{contactDetails.partnerTitle} • {contactDetails.partnerPhoneDisplay}</p>
              </div>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-light">
              MBS Properties serves high-value Pakistani investors and Overseas Pakistanis with institutional real estate advisory, title verification, and vetted project allocations.
            </p>
            <div className="mt-4 pt-3 border-t border-white/10 text-xs text-white/50 space-y-0.5">
              <p>Location: {contactDetails.location}</p>
              <p className="text-gold mt-0.5">{contactDetails.partnerStatus}</p>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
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

          {/* Col 3: Investor Desks */}
          <div>
            <h3 className="text-xs tracking-wider text-gold font-semibold mb-4">
              Advisory Desks
            </h3>
            <div className="space-y-4 text-xs">
              <div className="border-l-2 border-gold/50 pl-3">
                <p className="font-semibold text-ivory tracking-wide">Principal Advisory Office</p>
                <p className="text-white/70 mt-0.5">{contactDetails.location}</p>
                <p className="text-white/50 text-xs mt-0.5">Bahria Town Commercial Axis, Lahore</p>
              </div>
              <div className="border-l-2 border-gold/50 pl-3">
                <p className="font-semibold text-ivory tracking-wide">Specialized Non-Resident Desk</p>
                <p className="text-white/70 mt-0.5">The Overseas Pakistani Concierge</p>
                <p className="text-white/50 text-xs mt-0.5">London • Dubai • New York • Riyadh Remote Conveyance</p>
              </div>
            </div>
          </div>

          {/* Col 4: Direct Contact matching Reference */}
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
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0 translate-y-[0.5px]" />
                <a
                  href={`tel:${contactDetails.phonePrimary}`}
                  className="hover:text-gold transition-colors font-mono leading-none"
                >
                  {contactDetails.phoneDisplay}
                </a>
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
                href={`https://wa.me/${contactDetails.whatsappNumber}?text=Hello%20Zulnurain%20Mustafa,%20I%20would%20like%20to%20consult%20on%20MBS%20Properties%20portfolio.`}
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

        {/* Regulatory & Compliance Disclaimers */}
        <div className="pt-8 border-t border-white/10 text-xs text-white/50 leading-relaxed space-y-2.5">
          <p>
            <strong className="text-white/70">Fiduciary Disclosure:</strong> MBS Properties (led by Zulnurain Mustafa — Founder & CEO, and Mian Qasim — Partner & Co-Founder) is an independent real estate advisory and investment consultancy based in Lahore, Pakistan. We serve as an Authorized Partner of ABS Developers, facilitating transparent client representation, official payment plans, and on-ground site verification. Real estate investments involve developmental, market, and liquidity factors; MBS Properties does not guarantee fixed financial returns or speculative profit rates.
          </p>
          <p>
            <strong className="text-white/70">ABS Developers Representation:</strong> Pearl One Courtyard and Pearl One Tower are developed and constructed by ABS Developers. MBS Properties provides authorized client representation, advisory due diligence, and verified allotment coordination under official developer terms.
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <p>© {new Date().getFullYear()} {contactDetails.brandName}. All Rights Reserved.</p>
            <span className="hidden sm:inline text-white/20">•</span>
            <SocialLinks variant="footer" className="scale-90 origin-left" />
          </div>
          <div className="flex flex-wrap items-center sm:justify-end gap-x-6 gap-y-2">
            <Link href="/about" className="hover:text-gold transition-colors">
              Founder & Philosophy
            </Link>
            <Link href="/investment" className="hover:text-gold transition-colors">
              Advisory Framework
            </Link>
            <Link href="/abs-developers" className="hover:text-gold transition-colors">
              ABS Developers Synergy
            </Link>
            <Link href="/contact" className="hover:text-gold transition-colors">
              Contact Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
