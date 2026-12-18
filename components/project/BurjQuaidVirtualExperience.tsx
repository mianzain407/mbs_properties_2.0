'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Compass,
  Maximize2,
  Minimize2,
  Layers,
  ArrowRight,
  ArrowLeft,
  Eye,
  CheckCircle2,
  MessageSquare,
  Building,
  Ruler,
  ZoomIn,
} from 'lucide-react';
import { contactDetails } from '@/data/navigation';

export interface ResidenceTier {
  id: string;
  name: string;
  type: string;
  level: string;
  elevationFeet: string;
  netArea: string;
  grossArea: string;
  floorplanImg: string;
  tagline: string;
  features: string[];
  exteriorPinTopPercent: number; // percentage from top of tower for interactive pin
}

const RESIDENCE_TIERS: ResidenceTier[] = [
  {
    id: 'penthouse-4bed',
    name: 'Presidential Sky Penthouse',
    type: '4 Bed Presidential',
    level: 'Floors 75 – 82 (Crown)',
    elevationFeet: '850+ FT',
    netArea: '4,250 SQ.FT',
    grossArea: '5,312 SQ.FT',
    floorplanImg: '/projects/burj-quaid/floorplans/4-bed-presidential.png',
    tagline: 'Apex crown residence with panoramic 360° sky views & dual master suites.',
    features: ['Private Sky Terrace', 'Double Height Ceilings', 'Direct High-Speed Elevator Access', 'Butler Pantry'],
    exteriorPinTopPercent: 14,
  },
  {
    id: 'royal-3bed',
    name: 'Executive Horizon Residence',
    type: '3 Bed Royal',
    level: 'Floors 60 – 74 (Upper Sky)',
    elevationFeet: '680+ FT',
    netArea: '2,442 SQ.FT',
    grossArea: '3,055 SQ.FT',
    floorplanImg: '/projects/burj-quaid/floorplans/3-bed-royal.png',
    tagline: 'Expansive family residence with private lobby and sunset-facing balconies.',
    features: ['Wraparound Balconies', 'Maids Quarters', 'Formal Dining Salon', 'DHA City Skyline Vista'],
    exteriorPinTopPercent: 28,
  },
  {
    id: 'royal-2bed',
    name: 'Signature Royal Residence',
    type: '2 Bed Royal',
    level: 'Floors 25 – 59 (Mid Tower)',
    elevationFeet: '380+ FT',
    netArea: '1,747 SQ.FT',
    grossArea: '2,185 SQ.FT',
    floorplanImg: '/projects/burj-quaid/floorplans/2-bed-royal.png',
    tagline: 'The pinnacle of luxury urban living with generous open-plan layouts.',
    features: ['Primary Master Suite', 'En-Suite Luxury Baths', 'Designer Open Kitchen', 'Panoramic Floor-to-Ceiling Glazing'],
    exteriorPinTopPercent: 48,
  },
  {
    id: 'royal-1bed',
    name: 'Executive Urban Suite',
    type: '1 Bed Royal',
    level: 'Floors 10 – 24 (Lower Sky)',
    elevationFeet: '180+ FT',
    netArea: '871 SQ.FT',
    grossArea: '1,090 SQ.FT',
    floorplanImg: '/projects/burj-quaid/floorplans/1-bed-royal.png',
    tagline: 'High-yield premium residence designed for executive professionals.',
    features: ['Spacious Living Lounge', 'Private Bedroom Suite', 'Modern Open Kitchen', 'Scenic Motorway Corridor View'],
    exteriorPinTopPercent: 72,
  },
];

type ViewMode = 'tower' | 'interior';
type RoomType = 'living' | 'bedroom' | 'balcony' | 'blueprint';

const ROOM_VIEWS: { id: RoomType; label: string; icon: string; image: string; description: string }[] = [
  {
    id: 'living',
    label: 'LIVING & DINING',
    icon: '🛋️',
    image: '/projects/burj-quaid/interior/living-dining.png',
    description: 'High-altitude grand living salon with floor-to-ceiling glass and panoramic horizon.',
  },
  {
    id: 'bedroom',
    label: 'PRIMARY BEDROOM',
    icon: '🛏️',
    image: '/projects/burj-quaid/interior/primary-bedroom.jpg',
    description: 'Master bedroom suite with fluted acoustic paneling, brass sconces, and private walkout terrace.',
  },
  {
    id: 'balcony',
    label: 'BALCONY & SKYLINE',
    icon: '🌅',
    image: '/projects/burj-quaid/interior/balcony-skyline.png',
    description: 'Unrivaled 941-foot high-altitude perspective overlooking DHA City & the M-9 corridor.',
  },
  {
    id: 'blueprint',
    label: '2D BLUEPRINT',
    icon: '📐',
    image: '', // dynamic from active residence
    description: 'Detailed architectural 2D blueprint layout with exact room allocations & dimensions.',
  },
];

export function BurjQuaidVirtualExperience() {
  const [viewMode, setViewMode] = useState<ViewMode>('interior');
  const [selectedResidence, setSelectedResidence] = useState<ResidenceTier>(RESIDENCE_TIERS[2]); // 2 Bed Royal default
  const [activeRoom, setActiveRoom] = useState<RoomType>('bedroom');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState(false);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const currentRoomData = ROOM_VIEWS.find((r) => r.id === activeRoom) || ROOM_VIEWS[1];
  const activeImage =
    activeRoom === 'blueprint'
      ? selectedResidence.floorplanImg
      : currentRoomData.image;

  return (
    <div
      className={`relative w-full rounded-xl overflow-hidden bg-navy-950 text-white border border-gold/40 shadow-2xl transition-all duration-300 ${isFullscreen
        ? 'fixed inset-0 z-[9999] rounded-none h-screen'
        : 'my-10 min-h-[620px] sm:min-h-[720px]'
        }`}
    >
      {/* Top Experience Navigation Bar */}
      <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-between px-4 sm:px-6 py-4 bg-gradient-to-b from-navy-950/95 via-navy-950/70 to-transparent backdrop-blur-md border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gold/20 border border-gold/40 flex items-center justify-center text-gold shadow-inner">
            <Building className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold">
                BURJ QUAID
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gold/15 text-gold border border-gold/30">
                82 STOREYS • 941 FT
              </span>
            </div>
            <p className="text-[11px] text-white/60 tracking-wider font-light">
              Interactive 3D Virtual Tower & Interior Walkthrough
            </p>
          </div>
        </div>

        {/* View Mode Switcher Pills (Tower View vs Interior Tour) */}
        <div className="flex items-center gap-2">
          <div className="bg-black/60 backdrop-blur-md p-1 rounded-lg border border-white/15 flex items-center text-xs">
            <button
              onClick={() => setViewMode('tower')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all font-medium ${viewMode === 'tower'
                ? 'bg-gold text-navy-950 font-bold shadow-md'
                : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tower</span> Elevation
            </button>
            <button
              onClick={() => setViewMode('interior')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all font-medium ${viewMode === 'interior'
                ? 'bg-gold text-navy-950 font-bold shadow-md'
                : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Walk Inside</span>
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </button>
          </div>

          <button
            onClick={toggleFullscreen}
            aria-label="Toggle Fullscreen"
            className="p-2 rounded-lg bg-black/50 border border-white/15 text-white/80 hover:text-gold hover:border-gold/40 transition-colors hidden sm:block"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MODE 1: EXTERIOR TOWER ELEVATION & FLOOR SELECTOR */}
      {/* ============================================================== */}
      {viewMode === 'tower' && (
        <div className="relative w-full h-[640px] sm:h-[720px] flex flex-col lg:flex-row items-center pt-20 pb-6 px-4 sm:px-8">
          {/* Background Ambient Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-navy-950/80 to-navy-950 -z-10" />

          {/* Left / Center: Interactive Skyscraper Elevation */}
          <div className="relative flex-1 w-full h-[360px] lg:h-full flex items-center justify-center">
            <div className="relative h-full max-h-[580px] aspect-[9/16] rounded-xl overflow-hidden border border-gold/30 shadow-2xl bg-black/40">
              <Image
                src="/projects/burj-quaid-flagship.jpg"
                alt="Burj Quaid 941 FT Skyscraper Elevation"
                fill
                className="object-cover object-center"
                priority
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/30" />

              {/* Interactive Floor Selector Hotspots on Skyscraper */}
              {RESIDENCE_TIERS.map((tier) => {
                const isSelected = selectedResidence.id === tier.id;
                return (
                  <button
                    key={tier.id}
                    onClick={() => setSelectedResidence(tier)}
                    style={{ top: `${tier.exteriorPinTopPercent}%` }}
                    className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 group flex items-center gap-2 transition-all duration-300 ${isSelected ? 'scale-110' : 'hover:scale-105'
                      }`}
                  >
                    {/* Glowing Pulse Dot */}
                    <span className="relative flex h-5 w-5 items-center justify-center">
                      {isSelected && (
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
                      )}
                      <span
                        className={`relative inline-flex rounded-full h-3.5 w-3.5 border-2 ${isSelected
                          ? 'bg-gold border-white shadow-[0_0_15px_#C5A572]'
                          : 'bg-white/40 border-gold/80 group-hover:bg-gold'
                          }`}
                      />
                    </span>

                    {/* Floor Label Badge */}
                    <span
                      className={`text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-md backdrop-blur-md transition-all whitespace-nowrap shadow-lg border ${isSelected
                        ? 'bg-gold text-navy-950 border-white font-bold'
                        : 'bg-navy-950/80 text-white/90 border-white/20 group-hover:border-gold group-hover:text-gold'
                        }`}
                    >
                      {tier.type} ({tier.elevationFeet})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Selected Floor Details & Walk Inside CTA */}
          <div className="w-full lg:w-[420px] shrink-0 mt-4 lg:mt-0 lg:pl-6 z-20">
            <div className="bg-navy-900/90 backdrop-blur-xl border border-gold/40 rounded-xl p-5 sm:p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[11px] uppercase tracking-widest text-gold font-bold flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  Floor Elevation Selector
                </span>
                <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-gold/15 text-gold border border-gold/30">
                  {selectedResidence.elevationFeet}
                </span>
              </div>

              <div>
                <span className="text-xs text-white/50 uppercase tracking-wider block font-mono">
                  {selectedResidence.level}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white font-manrope mt-0.5">
                  {selectedResidence.name}
                </h3>
                <p className="text-xs text-white/70 mt-1 leading-relaxed">
                  {selectedResidence.tagline}
                </p>
              </div>

              {/* Area Metrics */}
              <div className="grid grid-cols-2 gap-2.5 bg-black/40 p-3 rounded-lg border border-white/10">
                <div>
                  <span className="text-[10px] uppercase text-white/50 block">Net Liveable</span>
                  <span className="text-sm font-bold text-gold font-mono">
                    {selectedResidence.netArea}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-white/50 block">Gross Area</span>
                  <span className="text-sm font-bold text-white font-mono">
                    {selectedResidence.grossArea}
                  </span>
                </div>
              </div>

              {/* Key Features */}
              <div className="space-y-1.5 pt-1">
                {selectedResidence.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-white/80">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Floor Switcher Selector List */}
              <div className="pt-2">
                <label className="text-[10px] uppercase tracking-wider text-white/50 font-bold block mb-2">
                  Select Unit Tier:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {RESIDENCE_TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      onClick={() => setSelectedResidence(tier)}
                      className={`text-left p-2 rounded-lg border text-xs transition-all ${selectedResidence.id === tier.id
                        ? 'bg-gold/20 border-gold text-gold font-bold shadow-sm'
                        : 'bg-black/30 border-white/10 text-white/70 hover:border-white/30'
                        }`}
                    >
                      <div className="font-semibold truncate">{tier.type}</div>
                      <div className="text-[10px] opacity-70 truncate">{tier.netArea}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary Call to Action: Walk Inside */}
              <button
                onClick={() => {
                  setActiveRoom('bedroom');
                  setViewMode('interior');
                }}
                className="w-full mt-2 py-3.5 px-4 rounded-lg bg-gradient-to-r from-gold via-gold-400 to-gold text-navy-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-gold/20 group"
              >
                <span>Walk Inside Residence ({selectedResidence.type})</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODE 2: CINEMATIC INTERIOR ROOM WALKTHROUGH */}
      {/* Exact experience as seen in Video 2 ("The Solenne Brickell Bay") */}
      {/* ============================================================== */}
      {viewMode === 'interior' && (
        <div className="relative w-full h-[640px] sm:h-[720px] overflow-hidden select-none">
          {/* Active Room Background Image or 2D Blueprint Display */}
          {activeRoom === 'blueprint' ? (
            <div className="absolute inset-0 bg-[#0B0F17] flex items-center justify-center p-6 sm:p-12 z-0">
              <div className="relative w-full max-w-4xl h-full flex flex-col items-center justify-center">
                <div className="relative w-full h-[400px] sm:h-[480px]">
                  <Image
                    src={selectedResidence.floorplanImg}
                    alt={`${selectedResidence.type} 2D Architectural Blueprint`}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
                {/* Click to Zoom In Blueprint Overlay */}
                <button
                  onClick={() => setIsZoomModalOpen(true)}
                  className="mt-3 flex items-center gap-2 px-4 py-2 rounded-lg bg-navy-900/90 border border-gold/50 text-gold text-xs font-semibold hover:bg-gold hover:text-navy-950 transition-colors shadow-lg"
                >
                  <ZoomIn className="w-4 h-4" />
                  <span>Enlarge Full Resolution Blueprint</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 z-0 transition-opacity duration-700 ease-in-out">
              <Image
                src={activeImage}
                alt={currentRoomData.label}
                fill
                className="object-cover object-center transform hover:scale-105 transition-transform duration-1000 ease-out"
                priority
              />
              {/* Subtle Luxury Vignette & Shadow Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/60 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30 pointer-events-none" />
            </div>
          )}

          {/* Floating Subtle Residence Tier Dropdown (Top Right below header) */}
          <div className="absolute top-20 right-4 sm:right-6 z-20 flex items-center gap-2">
            <span className="hidden sm:inline-block text-[11px] uppercase tracking-wider text-white/70 font-mono">
              Switch Residence:
            </span>
            <select
              value={selectedResidence.id}
              onChange={(e) => {
                const found = RESIDENCE_TIERS.find((t) => t.id === e.target.value);
                if (found) setSelectedResidence(found);
              }}
              className="bg-navy-950/80 backdrop-blur-md text-white text-xs font-medium border border-gold/40 rounded-lg px-3 py-1.5 focus:outline-none focus:border-gold hover:border-gold transition-colors cursor-pointer"
            >
              {RESIDENCE_TIERS.map((tier) => (
                <option key={tier.id} value={tier.id} className="bg-navy-950 text-white">
                  {tier.type} ({tier.netArea})
                </option>
              ))}
            </select>
          </div>

          {/* ========================================================== */}
          {/* BOTTOM-LEFT: UNIT & ROOM CREDENTIALS (Matches Video 2 layout) */}
          {/* ========================================================== */}
          <div className="absolute bottom-6 left-4 sm:left-8 z-20 max-w-md pointer-events-auto">
            {/* Back to Tower Elevation Button */}
            <button
              onClick={() => setViewMode('tower')}
              className="mb-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/60 hover:bg-gold/20 text-white/80 hover:text-gold border border-white/20 hover:border-gold/50 text-xs font-medium backdrop-blur-md transition-all shadow-md group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Tower View</span>
            </button>

            {/* Residence Level & Unit Identifier */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono tracking-widest uppercase text-gold font-bold">
                  {selectedResidence.level}
                </span>
                <span className="w-1 h-1 rounded-full bg-white/40" />
                <span className="text-[11px] uppercase tracking-wider text-white/70 font-mono">
                  RESIDENCE A
                </span>
              </div>

              {/* Active Room Title */}
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-manrope drop-shadow-md">
                {activeRoom === 'blueprint' ? (
                  <span>Architectural Blueprint</span>
                ) : (
                  <span>{currentRoomData.label}</span>
                )}
              </h2>

              {/* Area Specifications */}
              <div className="flex items-center gap-3 pt-1 text-xs text-white/80 font-light">
                <div className="flex items-center gap-1">
                  <Ruler className="w-3.5 h-3.5 text-gold" />
                  <span className="font-semibold text-white">{selectedResidence.netArea}</span>
                  <span className="text-white/50">Net</span>
                </div>
                <span className="text-white/30">•</span>
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-white">{selectedResidence.grossArea}</span>
                  <span className="text-white/50">Gross</span>
                </div>
              </div>

              {/* Room Description */}
              <p className="text-xs text-white/70 pt-1 line-clamp-2 max-w-sm hidden sm:block">
                {activeRoom === 'blueprint'
                  ? selectedResidence.tagline
                  : currentRoomData.description}
              </p>
            </div>
          </div>

          {/* ========================================================== */}
          {/* BOTTOM-RIGHT: INTERACTIVE ROOM SWITCHER PILLS (Matches Video 2) */}
          {/* ========================================================== */}
          <div className="absolute bottom-6 right-4 sm:right-8 z-20 pointer-events-auto">
            <div className="bg-black/75 backdrop-blur-xl border border-white/20 p-1.5 sm:p-2 rounded-2xl shadow-2xl flex flex-wrap sm:flex-nowrap items-center gap-1.5 max-w-[calc(100vw-2rem)]">
              {ROOM_VIEWS.map((room) => {
                const isActive = activeRoom === room.id;
                return (
                  <button
                    key={room.id}
                    onClick={() => setActiveRoom(room.id)}
                    className={`flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs font-bold tracking-wider transition-all duration-200 uppercase whitespace-nowrap ${isActive
                      ? 'bg-gold text-navy-950 shadow-lg shadow-gold/25 scale-[1.03]'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                      }`}
                  >
                    <span>{room.icon}</span>
                    <span>{room.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Quick Inquiry floating button */}
            <div className="mt-3 flex justify-end">
              <a
                href={`https://wa.me/${contactDetails.whatsappNumber}?text=Inquiring%20about%20virtual%20tour%20for%20Burj%20Quaid%20${encodeURIComponent(selectedResidence.type)}%20(${encodeURIComponent(selectedResidence.level)})`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-600/90 hover:bg-emerald-500 text-white text-[11px] font-semibold tracking-wide backdrop-blur-md border border-emerald-400/30 transition-all shadow-md"
              >
                <MessageSquare className="w-3 h-3" />
                <span>Reserve {selectedResidence.type}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Blueprint Enlarge Zoom Modal */}
      {isZoomModalOpen && (
        <div className="fixed inset-0 z-[10000] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-5xl flex items-center justify-between pb-4 border-b border-white/20 text-white">
            <div>
              <span className="text-xs uppercase tracking-widest text-gold font-bold">
                2D ARCHITECTURAL BLUEPRINT
              </span>
              <h3 className="text-lg font-bold font-manrope">
                {selectedResidence.type} • {selectedResidence.netArea} Net
              </h3>
            </div>
            <button
              onClick={() => setIsZoomModalOpen(false)}
              className="px-4 py-1.5 rounded-lg bg-white/10 hover:bg-gold hover:text-navy-950 text-white text-xs font-semibold transition-colors"
            >
              Close Blueprint ✕
            </button>
          </div>

          <div className="relative w-full max-w-5xl flex-1 mt-4">
            <Image
              src={selectedResidence.floorplanImg}
              alt="High-Res 2D Floor Plan"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
