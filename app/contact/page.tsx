import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/hero/PageHeader';
import { ConsultationForm } from '@/components/forms/ConsultationForm';
import { internationalDesks, contactDetails } from '@/data/navigation';
import { Phone, Mail, MessageSquare, Clock, Globe, Share2 } from 'lucide-react';
import { SocialLinks } from '@/components/social/SocialLinks';

export const metadata: Metadata = {
  title: "Contact Advisory Desk | Let's Discuss Your Next Property Decision",
  description:
    'Initiate a confidential consultation regarding your next property decision with Founder & CEO Zulnurain Mustafa (+92 310 7193796), Partner & Co-Founder Mian Qasim (+92 320 4802271), and the MBS Properties advisory team in Lahore, Pakistan.',
  keywords: [
    'Contact MBS Properties',
    'MBS Properties Phone Number',
    'Zulnurain Mustafa WhatsApp',
    'Mian Qasim Contact',
    'Lahore Real Estate Consultation',
    'Overseas Pakistani Property Help Desk',
  ],
  alternates: {
    canonical: 'https://www.mbsproperties.co/contact',
  },
  openGraph: {
    title: "Contact Advisory Desk | MBS Properties",
    description:
      'Direct contact channels for Founder & CEO Zulnurain Mustafa and Partner & Co-Founder Mian Qasim. Schedule a confidential property investment consultation.',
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
        description="Connect with Founder & CEO Zulnurain Mustafa and our senior advisory team. We provide high-value domestic investors and Overseas Pakistanis with transparent, fiduciary guidance."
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
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-6">
                  {contactDetails.brandName} • {contactDetails.partnerStatus}
                </p>

                <div className="space-y-4 text-xs sm:text-sm">
                  {/* WhatsApp Direct — Zulnurain Mustafa */}
                  <a
                    href={`https://wa.me/${contactDetails.whatsappNumber}?text=Hello%20Zulnurain%20Mustafa,%20I%20would%20like%20to%20consult%20on%20MBS%20Properties%20portfolio.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded bg-gold/10 border border-gold/40 flex items-center justify-between text-navy dark:text-ivory hover:bg-gold/20 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <MessageSquare className="w-5 h-5 text-gold shrink-0" />
                      <div>
                        <p className="font-semibold">{contactDetails.founderAndCeo} — {contactDetails.founderTitle}</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
                          {contactDetails.phoneDisplay}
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

                  {/* Telephone Line */}
                  <div className="flex items-start gap-3 p-3 rounded bg-neutral-50 dark:bg-[#071522]">
                    <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Principal Advisory Desk
                      </p>
                      <div className="flex flex-col sm:flex-row sm:gap-4 mt-0.5">
                        <a
                          href={`tel:${contactDetails.phonePrimary}`}
                          className="font-semibold text-navy dark:text-ivory hover:text-gold transition-colors text-xs font-mono"
                        >
                          Zulnurain: {contactDetails.phoneDisplay}
                        </a>
                        <a
                          href={`tel:${contactDetails.partnerPhonePrimary}`}
                          className="font-semibold text-navy dark:text-ivory hover:text-gold transition-colors text-xs font-mono"
                        >
                          Mian Qasim: {contactDetails.partnerPhoneDisplay}
                        </a>
                      </div>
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

              {/* Official Social Media Channels & Video Desk */}
              <div className="p-8 rounded-sm bg-white dark:bg-[#0B1F33] border border-black/8 dark:border-white/10 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-[0.24em] font-semibold text-gold">
                    DIGITAL PRESENCE & MEDIA
                  </span>
                  <Share2 className="w-3.5 h-3.5 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-navy dark:text-ivory mb-2">
                  Official Channels
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-5 leading-relaxed">
                  Verify our developmental coverage, on-ground video tours, and corporate disclosures across verified profiles:
                </p>
                <SocialLinks variant="card" />
              </div>

              {/* Physical Base & Overseas Liaison */}
              <div className="p-8 rounded-sm bg-white dark:bg-[#0B1F33] border border-black/8 dark:border-white/10 shadow-sm">
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gold block mb-2">
                  Headquarters & Desks
                </span>
                <h3 className="text-xl font-bold text-navy dark:text-ivory mb-6">
                  Advisory Presence
                </h3>

                <div className="space-y-5">
                  {internationalDesks.map((desk) => (
                    <div key={desk.region} className="border-l-2 border-gold/50 pl-3 text-xs">
                      <p className="font-bold text-navy dark:text-ivory">{desk.region}</p>
                      <p className="text-neutral-500 dark:text-neutral-400 font-mono mt-0.5">{desk.city}</p>
                      <p className="text-neutral-600 dark:text-neutral-300 mt-1 font-light">{desk.address}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Confidential Form */}
            <div className="lg:col-span-7">
              <ConsultationForm className="shadow-xl" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
