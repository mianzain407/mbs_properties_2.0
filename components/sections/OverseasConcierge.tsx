'use client';

import React from 'react';
import Link from 'next/link';
import { Video, Presentation, Compass, FileText, Eye, MessageSquare, ArrowUpRight, Globe } from 'lucide-react';
import { Reveal } from '../motion/Reveal';

export function OverseasConcierge() {
  const services = [
    {
      icon: Video,
      title: 'Encrypted Video Consultations',
      desc: 'One-on-one private sessions coordinated across London, Dubai, New York, and Riyadh time zones.',
    },
    {
      icon: Presentation,
      title: 'Architectural & Master Plan Tours',
      desc: 'Official 3D walkthroughs, floorplan allocations, and developer milestone audits across all 3 societies.',
    },
    {
      icon: Compass,
      title: 'Corridor & Macro Due Diligence',
      desc: 'Independent assessment of transit access, LDA NOC standing, and long-term capital preservation.',
    },
    {
      icon: FileText,
      title: 'RDA & Digital Escrow Support',
      desc: 'Guidance on Roshan Digital Account remittances, State Bank compliance, and transparent digital conveyance.',
    },
    {
      icon: Eye,
      title: 'On-Ground Physical Site Audits',
      desc: 'High-definition video progress verifications and VIP facilitation for visiting family representatives in Lahore.',
    },
    {
      icon: MessageSquare,
      title: 'Executive WhatsApp Concierge',
      desc: 'Direct, continuous advisory liaison with senior leadership throughout construction and possession.',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#07131F] text-white relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Context & Editorial */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C8A45D]/40 bg-[#C8A45D]/10 text-[#C8A45D] text-[10px] font-bold uppercase tracking-[0.22em] mb-4">
                <Globe className="w-3.5 h-3.5" />
                <span>Specialized Non-Resident Desk</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[0.06em] text-white font-manrope leading-[1.1]">
                Invest in Pakistan. <br />
                <span className="text-[#C8A45D] font-serif italic font-normal">
                  From Anywhere.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-5 text-sm sm:text-base text-white/70 font-light leading-relaxed">
                Investing from London, Dubai, New York, or Riyadh should not carry uncertainty or geographic distance. MBS Properties acts as your fiduciary representative on the ground in Lahore—handling legal scrutiny, verified developer payments, and physical progress monitoring.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C8A45D] text-[#071522] text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#d4b47a] transition-all shadow-md group"
                >
                  <span>Book Virtual Consultation</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </Reveal>

            {/* Global Desks Ticker */}
            <Reveal delay={0.4}>
              <div className="mt-12 pt-6 border-t border-white/10">
                <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C8A45D] mb-3">
                  Non-Resident Client Desks
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-white/70 font-medium">
                  <span>London</span>
                  <span className="text-[#C8A45D]">•</span>
                  <span>Dubai</span>
                  <span className="text-[#C8A45D]">•</span>
                  <span>New York</span>
                  <span className="text-[#C8A45D]">•</span>
                  <span>Riyadh</span>
                  <span className="text-[#C8A45D]">•</span>
                  <span>Toronto</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: 6 Services Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {services.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={0.08 * idx}>
                    <div className="p-6 bg-[#0B1F33]/80 border border-white/10 hover:border-[#C8A45D]/60 transition-all duration-300 shadow-md group">
                      <div className="w-10 h-10 rounded-full bg-[#C8A45D]/10 border border-[#C8A45D]/30 flex items-center justify-center text-[#C8A45D] mb-4 group-hover:bg-[#C8A45D] group-hover:text-[#060F1A] transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-white uppercase tracking-wide font-manrope">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs text-white/60 font-light leading-relaxed">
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
