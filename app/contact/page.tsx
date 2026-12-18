import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/hero/PageHeader';
import { ConsultationForm } from '@/components/forms/ConsultationForm';
import { contactDetails, legalCredentials } from '@/data/navigation';
import { Phone, Mail, MessageSquare, Clock, Globe, Share2, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { SocialLinks } from '@/components/social/SocialLinks';
import { DynamicYouTubeSlot } from '@/components/media/DynamicYouTubeSlot';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Contact Advisory Desk | Let's Discuss Your Next Property Decision",
  description:
    'Initiate a confidential consultation with MBS Properties — Authorized Partners of ABS Developers, Urban City Lahore & Etihad Town. Contact Partner Mian Qasim (+92 320 7000691) or the company line (+92 320 7000699 / 042-36438442).',
  keywords: [
    'Contact MBS Properties',
    'MBS Properties Phone Number',
    'Mian Qasim Contact',
    'Lahore Real Estate Consultation',
    'Overseas Pakistani Property Help Desk',
    'Urban City Lahore Authorized Partner',
    'Etihad Town Authorized Partner',
  ],
  alternates: {
    canonical: 'https://www.mbsproperties.co/contact',
  },
  openGraph: {
    title: "Contact Advisory Desk | MBS Properties",
    description:
      'Direct contact channels for MBS Properties advisory team. Authorized Partners of ABS Developers, Urban City Lahore & Etihad Town.',
    url: 'https://www.mbsproperties.co/contact',
    images: [{ url: '/hero/weather-sky.jpg', width: 1376, height: 768, alt: 'Contact MBS Properties Advisory Desk' }],
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        category="Private Engagement"
        title="Let's Discuss Your Next Property Decision"
        description="Connect directly with our senior advisory desk. Authorized Partners of ABS Developers, Etihad Town (Phases 1–5) & Urban City Lahore — serving domestic and Overseas Pakistani investors."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="py-16 sm:py-24 bg-ivory dark:bg-[#071522] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Direct Channels & Desks */}
            <div className="lg:col-span-5 space-y-8">
              {/* Direct Touchpoints */}
              <div className="p-8 rounded-sm bg-white dark:bg-[#0B1F33] border border-black/8 dark:border-white/10 shadow-sm">
                <span className="text-[10px] uppercase tracking-[0.24em] font-semibold text-gold block mb-2">
                  DIRECT COMMUNICATIONS
                </span>
                <h3 className="text-xl font-bold text-navy dark:text-ivory mb-1">
                  Advisory Channels
                </h3>
                <div className="mb-6 pt-1 border-b border-black/5 dark:border-white/5 pb-4">
                  <p className="text-[11px] font-semibold text-gold uppercase tracking-wider mb-1.5">
                    Authorized Partner:
                  </p>
                  <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-600 dark:text-neutral-300">
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                      <span>ABS Developers</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                      <span>Urban City Lahore</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                      <span>Etihad Town</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4 text-xs sm:text-sm">
                  {/* Company WhatsApp */}
                  <a
                    href={`https://wa.me/${contactDetails.companyWhatsapp}?text=Hello%20MBS%20Properties,%20I%20would%20like%20to%20consult%20on%20your%20portfolio.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded bg-gold/10 border border-gold/40 flex items-center justify-between text-navy dark:text-ivory hover:bg-gold/20 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <MessageSquare className="w-5 h-5 text-gold shrink-0" />
                      <div>
                        <p className="font-semibold">MBS Properties — Company Line</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
                          {contactDetails.companyWhatsappDisplay}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-gold uppercase tracking-wider">
                      WhatsApp →
                    </span>
                  </a>

                  {/* WhatsApp Direct — Mian Qasim */}
                  <a
                    href={`https://wa.me/${contactDetails.partnerWhatsappNumber}?text=Hello%20Mian%20Qasim,%20I%20would%20like%20to%20consult%20on%20MBS%20Properties%20portfolio.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-navy dark:text-ivory hover:bg-emerald-500/20 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <MessageSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <div>
                        <p className="font-semibold">{contactDetails.partnerName} — {contactDetails.partnerTitle}</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
                          {contactDetails.partnerPhoneDisplay}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                      WhatsApp →
                    </span>
                  </a>

                  {/* Telephone Lines */}
                  <div className="flex items-start gap-3 p-3.5 rounded bg-neutral-50 dark:bg-[#071522] border border-black/5 dark:border-white/5">
                    <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <div className="w-full">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-gold mb-2">
                        Principal Advisory Desk
                      </p>
                      <ul className="space-y-1.5 text-xs">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                          <span className="text-neutral-500 dark:text-neutral-400">Mobile:</span>
                          <a
                            href={`tel:${contactDetails.companyMobile}`}
                            className="font-semibold text-navy dark:text-ivory hover:text-gold transition-colors font-mono"
                          >
                            {contactDetails.companyMobileDisplay}
                          </a>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                          <span className="text-neutral-500 dark:text-neutral-400">Landline:</span>
                          <a
                            href="tel:04236438442"
                            className="font-semibold text-navy dark:text-ivory hover:text-gold transition-colors font-mono"
                          >
                            {contactDetails.landlineDisplay}
                          </a>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                          <span className="text-neutral-500 dark:text-neutral-400">Mian Qasim:</span>
                          <a
                            href={`tel:${contactDetails.partnerPhonePrimary}`}
                            className="font-semibold text-navy dark:text-ivory hover:text-gold transition-colors font-mono"
                          >
                            {contactDetails.partnerPhoneDisplay}
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3 p-3 rounded bg-neutral-50 dark:bg-[#071522]">
                    <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Official Inquiries
                      </p>
                      <a
                        href={`mailto:${contactDetails.email}`}
                        className="font-semibold text-navy dark:text-ivory hover:text-gold transition-colors text-sm"
                      >
                        {contactDetails.email}
                      </a>
                    </div>
                  </div>

                  {/* Website */}
                  <div className="flex items-start gap-3 p-3 rounded bg-neutral-50 dark:bg-[#071522]">
                    <Globe className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Official Portal
                      </p>
                      <a
                        href={contactDetails.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-navy dark:text-ivory hover:text-gold transition-colors text-sm font-mono"
                      >
                        {contactDetails.website}
                      </a>
                    </div>
                  </div>

                  {/* Operating Hours */}
                  <div className="flex items-start gap-3 p-3 rounded bg-neutral-50 dark:bg-[#071522]">
                    <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Advisory Hours
                      </p>
                      <p className="font-semibold text-navy dark:text-ivory text-xs">
                        {contactDetails.workingHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Confidential Form */}
            <div className="lg:col-span-7">
              <ConsultationForm className="shadow-xl" />
            </div>
          </div>

          {/* Balanced Full-Width Row Below: Leadership + Digital Media + Global Client Desk */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {/* Institutional & Civic Credentials */}
            <div className="p-7 rounded-sm bg-white dark:bg-[#0B1F33] border border-gold/30 dark:border-gold/25 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.24em] font-semibold text-gold block mb-2">
                  INSTITUTIONAL LEADERSHIP
                </span>
                <h3 className="text-lg font-bold text-navy dark:text-ivory mb-1">
                  {contactDetails.founderAndCeo}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">
                  {contactDetails.founderTitle} — MBS Properties
                </p>
                <ul className="space-y-2 mb-4 text-xs text-neutral-700 dark:text-neutral-200">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                    <span className="font-semibold text-gold-700 dark:text-gold">Member, Lahore Chamber of Commerce &amp; Industry (LCCI)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                    <span className="font-medium">Member, Pakistan Youth Parliament</span>
                  </li>
                </ul>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 pt-4 border-t border-black/5 dark:border-white/10 leading-relaxed">
                Zulnurain Mustafa is a distinguished member of the Lahore Chamber of Commerce &amp; Industry (LCCI) and a recognized member of the Pakistan Youth Parliament, combining commercial acumen with civic leadership.
              </p>
            </div>

            {/* Official Social Media Channels & Video Desk */}
            <div className="p-7 rounded-sm bg-white dark:bg-[#0B1F33] border border-black/8 dark:border-white/10 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-[0.24em] font-semibold text-gold">
                    DIGITAL PRESENCE &amp; MEDIA
                  </span>
                  <Share2 className="w-3.5 h-3.5 text-gold" />
                </div>
                <h3 className="text-lg font-bold text-navy dark:text-ivory mb-2">
                  Official Channels
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-5 leading-relaxed">
                  Verify our developmental coverage, on-ground video tours, and corporate disclosures across verified profiles:
                </p>
              </div>
              <SocialLinks variant="card" />
            </div>

            {/* Overseas Pakistani Concierge & Legal Verification Card */}
            <div className="p-7 rounded-sm bg-white dark:bg-[#0B1F33] border border-gold/30 dark:border-gold/25 shadow-sm flex flex-col justify-between md:col-span-2 lg:col-span-1">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gold">
                    GLOBAL CLIENT DESK
                  </span>
                  <ShieldCheck className="w-4 h-4 text-gold" />
                </div>
                <h3 className="text-lg font-bold text-navy dark:text-ivory mb-3">
                  Overseas Pakistani Remote Concierge
                </h3>
                <ul className="space-y-2.5 text-xs text-neutral-600 dark:text-neutral-300">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                    <span>Dedicated Virtual Video Consultations for GCC, UK, Europe &amp; North America</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                    <span>SBP Roshan Digital Account (RDA) &amp; direct-to-developer banking verification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                    <span>
                      {legalCredentials.legalEntityName} — SECP CUIN <strong className="font-mono text-navy dark:text-gold">{legalCredentials.secpCuin}</strong> &amp; FBR NTN <strong className="font-mono text-navy dark:text-gold">{legalCredentials.fbrNtn}</strong>
                    </span>
                  </li>
                </ul>
              </div>
              <div className="mt-5 pt-4 border-t border-black/10 dark:border-white/10">
                <Link
                  href="/credentials"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:underline uppercase tracking-wider"
                >
                  <span>Verify SECP &amp; FBR Registration</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <DynamicYouTubeSlot
            slotKey="overseas-desk"
            eyebrow="Overseas Desk Video Briefing"
            heading="Overseas Pakistani Remote Concierge & Safe Investing Guide"
            className="mt-12"
          />
        </div>
      </section>
    </>
  );
}
