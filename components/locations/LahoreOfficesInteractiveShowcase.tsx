'use client';

import React, { useEffect, useId, useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageSquare,
  Compass,
  ArrowRight,
  ExternalLink,
  X,
} from 'lucide-react';
import { lahoreOfficeLocations, OfficeLocation, contactDetails } from '@/data/navigation';

interface LahoreOfficesInteractiveShowcaseProps {
  compact?: boolean;
}

function OfficeDetailBody({ office }: { office: OfficeLocation }) {
  return (
    <>
      <div>
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gold/20 text-gold border border-gold/40">
            {office.badge}
          </span>
          <span className="text-[11px] font-mono text-white/50 hidden lg:inline">
            Lahore Network
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-extrabold text-white font-serif leading-tight mt-1 pr-8 lg:pr-0">
          {office.name}
        </h3>
        <p className="text-xs text-gold font-medium mt-1">
          {office.district}
        </p>

        {/* Exact Address Box */}
        <div className="mt-4 p-3.5 rounded-xl bg-black/40 border border-white/10">
          <div className="flex items-start gap-2.5 text-xs text-white/90">
            <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
            <span className="leading-relaxed font-light">{office.address}</span>
          </div>
        </div>

        {/* Hours */}
        <div className="mt-4">
          <div className="flex items-center gap-2 text-xs text-white/75">
            <Clock className="w-3.5 h-3.5 text-gold shrink-0" />
            <span><strong>Hours:</strong> {office.timing}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-5 border-t border-white/10 mt-5 space-y-2.5">
        <a
          href={`https://wa.me/${contactDetails.whatsappNumber}?text=${encodeURIComponent(
            office.whatsappMessage
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_4px_16px_rgba(37,211,102,0.35)] active:scale-95 group"
        >
          <MessageSquare className="w-4 h-4 fill-white" />
          <span>Book Meeting at This Office</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </a>

        <div className="grid grid-cols-2 gap-2">
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              office.googleMapsQuery
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white/90 border border-white/15 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-gold" />
            <span>Google Maps</span>
          </a>

          <a
            href={`tel:${office.contactNumber}`}
            className="py-2.5 px-3 rounded-xl bg-[#0B1F33] hover:bg-[#112E4A] text-white border border-[#C8A45D]/40 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#C8A45D]" />
            <span>Call Desk</span>
          </a>
        </div>
      </div>
    </>
  );
}

export function LahoreOfficesInteractiveShowcase({ compact = false }: LahoreOfficesInteractiveShowcaseProps) {
  const [selectedOffice, setSelectedOffice] = useState<OfficeLocation>(lahoreOfficeLocations[0]);
  const [popupOffice, setPopupOffice] = useState<OfficeLocation | null>(null);
  const patternId = useId();

  useEffect(() => {
    if (!popupOffice) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPopupOffice(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [popupOffice]);

  const handlePinSelect = (office: OfficeLocation) => {
    setSelectedOffice(office);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setPopupOffice(office);
    }
  };

  const innerContent = (
    <div className={compact ? '' : 'relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
      {/* Section Heading */}
      <div className={`text-center max-w-2xl mx-auto ${compact ? 'mb-5 sm:mb-6' : 'mb-8 sm:mb-10'}`}>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/40 text-gold text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.25em] mb-2.5">
          <Compass className="w-3.5 h-3.5" />
          <span>Strategic Locations • Lahore Map</span>
        </div>
        <h2 className={`${compact ? 'text-xl sm:text-3xl' : 'text-2xl sm:text-4xl'} font-extrabold text-white font-serif tracking-tight`}>
          4 Strategic Offices Across Lahore
        </h2>
        <p className="mt-2 text-xs text-white/60 font-light">
          <span className="lg:hidden">Tap any office pin on the map to view details &amp; Google Maps directions</span>
          <span className="hidden lg:inline">Click any office pin on the map to view full details &amp; Google Maps directions</span>
        </p>
      </div>

      {/* Main Grid: Interactive Map (Left on desktop / Full width on mobile) & Side Card (Desktop only) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* LEFT COLUMN: INTERACTIVE STYLIZED LAHORE TRANSIT MAP */}
        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#040811] border border-gold/40 shadow-2xl flex flex-col justify-between p-4 sm:p-6">
        {/* Top Map Bar */}
        <div className="relative z-20 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-gold font-bold">
              Lahore Metropolitan Advisory Radar
            </span>
          </div>
          <span className="text-[10px] font-mono text-white/50">
            Click pin for details
          </span>
        </div>

        {/* Stylized Lahore Transit Map Vector Canvas */}
        <div className="relative w-full aspect-[1000/650] my-3 flex items-center justify-center select-none">
          <svg
            viewBox="0 0 1000 650"
            className="w-full h-full opacity-90"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background Grid Lines */}
            <pattern id={patternId} width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFFFFF" strokeWidth="0.5" strokeOpacity="0.04" />
            </pattern>
            <rect width="1000" height="650" fill={`url(#${patternId})`} />

            {/* Major Lahore Waterway: Ravi River */}
            <path
              d="M 50,20 C 180,90 260,180 320,280 C 370,360 410,480 430,640"
              stroke="#1A334E"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <text x="140" y="80" fill="#2E557A" fontSize="12" fontFamily="monospace" fontWeight="bold">
              RAVI RIVER
            </text>

            {/* Major Arterial 1: Lahore Ring Road (L-20 Loop) */}
            <path
              d="M 180,180 C 380,80 720,90 880,220 C 940,320 910,480 820,540 C 690,620 450,600 320,530"
              stroke="#C8A45D"
              strokeWidth="3.5"
              strokeDasharray="6 4"
              strokeOpacity="0.6"
            />
            <text x="680" y="140" fill="#C8A45D" fontSize="11" fontFamily="monospace" opacity="0.8">
              LAHORE RING ROAD (L-20)
            </text>

            {/* Major Arterial 2: Ferozepur Road (Gulberg -> Kasur) */}
            <line
              x1="520"
              y1="100"
              x2="720"
              y2="640"
              stroke="#4A6572"
              strokeWidth="5"
              strokeLinecap="round"
              strokeOpacity="0.7"
            />
            <text x="590" y="260" fill="#A0B2C6" fontSize="11" fontFamily="monospace" transform="rotate(32 590 260)">
              FEROZEPUR ROAD
            </text>

            {/* Major Arterial 3: Raiwind Road Corridor */}
            <path
              d="M 430,300 C 400,390 340,490 260,630"
              stroke="#4A6572"
              strokeWidth="5"
              strokeLinecap="round"
              strokeOpacity="0.7"
            />
            <text x="360" y="460" fill="#A0B2C6" fontSize="11" fontFamily="monospace" transform="rotate(-42 360 460)">
              RAIWIND ROAD
            </text>

            {/* Major Arterial 4: Canal Bank Road */}
            <path
              d="M 280,260 C 440,290 620,320 860,350"
              stroke="#254636"
              strokeWidth="4"
              strokeLinecap="round"
              strokeOpacity="0.8"
            />
            <text x="440" y="325" fill="#3D7D5D" fontSize="10" fontFamily="monospace">
              CANAL BANK ROAD
            </text>

            {/* Connecting Links */}
            <path d="M 720,330 L 850,330" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 3" strokeOpacity="0.3" />
            <path d="M 620,480 L 410,630" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 3" strokeOpacity="0.3" />
            <path d="M 250,620 L 400,630" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 3" strokeOpacity="0.3" />

            {/* Lahore Core Landmarks */}
            <circle cx="510" cy="220" r="4" fill="#FFFFFF" fillOpacity="0.4" />
            <text x="525" y="225" fill="#FFFFFF" fontSize="11" opacity="0.6">Gulberg / Main Market</text>

            <circle cx="560" cy="300" r="4" fill="#FFFFFF" fillOpacity="0.4" />
            <text x="575" y="305" fill="#FFFFFF" fontSize="11" opacity="0.6">Model Town</text>

            <circle cx="830" cy="250" r="4" fill="#FFFFFF" fillOpacity="0.4" />
            <text x="845" y="255" fill="#FFFFFF" fontSize="11" opacity="0.6">Allama Iqbal Airport</text>
          </svg>

          {/* Interactive Office Pins on Map */}
          {lahoreOfficeLocations.map((office, idx) => {
            const isSelected = selectedOffice.id === office.id;
            return (
              <button
                key={office.id}
                type="button"
                onClick={() => handlePinSelect(office)}
                style={{ left: `${office.mapX}%`, top: `${office.mapY}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center group transition-all duration-300 ${
                  isSelected ? 'scale-110 z-40' : 'hover:scale-105'
                }`}
                aria-label={`View ${office.name}`}
              >
                {/* Pulsing Ripple */}
                <div className="relative flex items-center justify-center">
                  {isSelected && (
                    <span className="hidden lg:block absolute w-11 h-11 rounded-full bg-gold animate-ping opacity-60" />
                  )}
                  <span className="lg:hidden absolute w-10 h-10 rounded-full bg-gold/30 animate-ping" />
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center font-bold text-[11px] sm:text-xs shadow-xl transition-all ${
                      isSelected
                        ? 'bg-gold text-navy-950 border-white shadow-[0_0_20px_#C8A45D]'
                        : 'bg-[#0E1F33] text-gold border-gold/80 group-hover:bg-gold group-hover:text-navy-950'
                    }`}
                  >
                    {idx + 1}
                  </div>
                </div>

                {/* Pin Label Badge */}
                <div
                  className={`mt-1 px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-bold whitespace-nowrap shadow-xl border transition-all ${
                    isSelected
                      ? 'bg-gold text-navy-950 border-white font-extrabold shadow-[0_4px_12px_rgba(0,0,0,0.8)]'
                      : 'bg-[#060D17]/95 text-white/90 border-white/25 group-hover:border-gold group-hover:text-gold'
                  }`}
                >
                  {office.name.split(' ')[0]} {office.name.split(' ')[1] || ''}
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Map Legend */}
        <div className="relative z-20 flex flex-wrap items-center justify-between pt-3 border-t border-white/10 text-[10px] text-white/50 gap-2 font-mono">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="w-2 h-0.5 bg-gold" /> Ring Road
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-0.5 bg-[#4A6572]" /> Major Arterials
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-gold" /> Active Office
            </span>
          </div>
          <span className="text-gold/80 font-bold">4 Verified Lahore Offices</span>
        </div>
      </div>

        {/* RIGHT COLUMN (DESKTOP ONLY): SIDE OFFICE DETAIL CARD */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-between p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#0B1A2C] via-[#071322] to-[#040A12] border border-gold/50 shadow-2xl">
          <OfficeDetailBody office={selectedOffice} />
        </div>
      </div>

      {/* MOBILE ONLY: Office Detail Popup Modal (opens when clicking any point on map in mobile) */}
      {popupOffice && (
        <div
          className="fixed inset-0 z-[10000] lg:hidden bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setPopupOffice(null)}
          role="dialog"
          aria-modal="true"
          aria-label={popupOffice.name}
        >
          <div
            className="relative w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-gradient-to-br from-[#0B1A2C] via-[#071322] to-[#040A12] border border-gold/60 shadow-[0_25px_70px_rgba(0,0,0,0.9)] p-5 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPopupOffice(null)}
              aria-label="Close office popup"
              className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-white/10 hover:bg-red-500/80 text-white border border-white/15 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <OfficeDetailBody office={popupOffice} />
          </div>
        </div>
      )}
    </div>
  );

  if (compact) {
    return (
      <div className="relative w-full rounded-2xl bg-[#060D17] text-white border border-gold/30 p-4 sm:p-7 overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/10 via-[#071424]/90 to-[#040910] pointer-events-none" />
        <div className="relative">{innerContent}</div>
      </div>
    );
  }

  return (
    <section className="relative w-full py-12 sm:py-16 bg-[#060D17] text-white border-y border-gold/30 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/10 via-[#071424]/90 to-[#040910] pointer-events-none" />
      {innerContent}
    </section>
  );
}
