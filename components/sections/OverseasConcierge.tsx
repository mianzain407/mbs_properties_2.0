'use client';

import React from 'react';
import Link from 'next/link';
import { Video, Presentation, Compass, FileText, Eye, MessageSquare, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../motion/Reveal';

export function OverseasConcierge() {
  const services = [
    {
      icon: Video,
      title: 'Virtual Consultations',
      desc: 'One-on-one encrypted video sessions scheduled across London, Dubai, New York, and Riyadh time zones.',
    },
    {
      icon: Presentation,
      title: 'Project Presentations',
      desc: 'Detailed architectural walkthroughs, master plan analysis, and official ABS Developers inventory reviews.',
    },
    {
      icon: Compass,
      title: 'Remote Property Guidance',
      desc: 'Independent assessment of location growth, corridor connectivity, and long-term asset value.',
    },
    {
      icon: FileText,
      title: 'Documentation Support',
      desc: 'Guidance on Roshan Digital Account (RDA) remittances, State Bank compliance, and digital conveyance.',
    },
    {
      icon: Eye,
      title: 'Site Visit Coordination',
      desc: 'High-definition video progress audits and facilitation for visiting family representatives in Lahore.',
    },
    {
      icon: MessageSquare,
      title: 'Client Communication',
      desc: 'Continuous advisory updates via dedicated WhatsApp concierge and executive liaison.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-ivory dark:bg-[#0B1F33] text-navy dark:text-ivory transition-colors border-t border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold block mb-2">
                Specialized Non-Resident Desk
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy dark:text-ivory font-manrope leading-tight">
                Invest in Pakistan. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-600 via-gold to-gold-400 font-serif italic font-normal">
                  From Anywhere.
                </span>
              </h2>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] font-semibold text-gold">
                The Overseas Pakistani Concierge
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-6 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                Investing from London, Dubai, New York, or Riyadh should not carry uncertainty. We bridge the geographic divide with institutional documentation, independent on-ground oversight, and remote virtual consultation.
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-gold text-navy-950 text-xs font-bold uppercase tracking-[0.14em] hover:bg-gold-400 transition-colors shadow-sm"
                >
                  <span>Book a Virtual Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* 6 Structured Non-Resident Services */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {services.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={0.08 * idx}>
                    <div className="p-6 rounded-sm bg-white dark:bg-[#071522] border border-black/8 dark:border-white/10 shadow-sm hover:border-gold/50 transition-all">
                      <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-3.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-navy dark:text-ivory">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
