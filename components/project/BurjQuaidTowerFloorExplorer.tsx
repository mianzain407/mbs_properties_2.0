'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Building,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  X,
  CheckCircle2,
  Layers,
  Move3D,
  MessageSquare,
} from 'lucide-react';
import { contactDetails } from '@/data/navigation';

export interface UnitPlan {
  id: string;
  title: string;
  type: string;
  netArea: string;
  grossArea: string;
  image: string;
  description: string;
  placementHighlights: string[];
  towerPinTopPercent: number;
}

export const BURJ_QUAID_UNITS: UnitPlan[] = [
  {
    id: '1bhk-type1',
    title: '1 BHK Apartment',
    type: 'Type 1',
    netArea: '527 SQ.FT',
    grossArea: '660 SQ.FT',
    image: '/projects/burj-quaid/units/1bhk-type1-527.png',
    description:
      'Efficient modern floor plan with open-concept living, linear kitchen, private master bedroom, luxury bath, and outdoor balcony with DHA City vistas.',
    placementHighlights: [
      'Private Master Bedroom with balcony access',
      'Attached modern luxury bathroom',
      'Open-plan living & lounge area',
      'Sleek linear chef kitchenette',
      'Outdoor balcony overlooking DHA City',
    ],
    towerPinTopPercent: 74,
  },
  {
    id: '1bhk-type2',
    title: '1 BHK Apartment',
    type: 'Type 2',
    netArea: '871 SQ.FT',
    grossArea: '1090 SQ.FT',
    image: '/projects/burj-quaid/units/1bhk-type2-871.png',
    description:
      'Generous executive suite with dedicated dining salon, guest powder room, master bedroom, and wide sunset-facing balcony.',
    placementHighlights: [
      'Primary Master Suite with floor-to-ceiling glass',
      'Formal 6-seater dining salon & family lounge',
      'Full guest powder room + master en-suite bath',
      'Independent corridor entrance lobby',
      'Extended full-width skyline terrace balcony',
    ],
    towerPinTopPercent: 68,
  },
  {
    id: '2bhk-type1',
    title: '2 BHK Apartment',
    type: 'Type 1',
    netArea: '1183 SQ.FT',
    grossArea: '1480 SQ.FT',
    image: '/projects/burj-quaid/units/2bhk-type1-1183.png',
    description:
      'Dual-bedroom residence with foyer, open dining salon, two en-suite bedrooms, modern kitchen and full-width outdoor balcony.',
    placementHighlights: [
      'Two spacious bedrooms with attached designer bathrooms',
      'Central living & dining salon with balcony connectivity',
      'Chef kitchen with dedicated laundry/utility space',
      'Dedicated entry foyer for private corridor separation',
      'Wraparound balcony with scenic panoramic views',
    ],
    towerPinTopPercent: 54,
  },
  {
    id: '2bhk-type2',
    title: '2 BHK Apartment',
    type: 'Type 2',
    netArea: '1747 SQ.FT',
    grossArea: '2185 SQ.FT',
    image: '/projects/burj-quaid/units/2bhk-type2-1747.png',
    description:
      'Grand dual-suite residence with sweeping family lounge, formal dining zone, two oversized master suites, and expansive private terrace.',
    placementHighlights: [
      'Two oversized master bedrooms with walk-in closet space',
      'Expansive formal family lounge & dining salon',
      'Separate entrance lobby for complete private living',
      'Enclosed chef kitchen with attached utility room',
      'Extended private terrace with panoramic horizon views',
    ],
    towerPinTopPercent: 46,
  },
  {
    id: '3bhk-type1',
    title: '3 BHK Apartment',
    type: 'Type 1',
    netArea: '1747 SQ.FT',
    grossArea: '2185 SQ.FT',
    image: '/projects/burj-quaid/units/3bhk-type1-1747.png',
    description:
      'Three-bedroom family residence with grand living and dining hall, chef kitchen, maid quarters, and panoramic floor-to-ceiling balconies.',
    placementHighlights: [
      'Three private bedrooms with palatial master suite',
      'Grand open living lounge and formal banquet dining',
      'Dedicated maid quarters with independent washroom',
      'Gourmet contemporary kitchen with service access',
      'Panoramic floor-to-ceiling glass balconies',
    ],
    towerPinTopPercent: 32,
  },
  {
    id: '3bed-penthouse',
    title: '3 Bed Pent House',
    type: 'Type 1',
    netArea: '2442 SQ.FT',
    grossArea: '3055 SQ.FT',
    image: '/projects/burj-quaid/units/3bed-penthouse-2442.png',
    description:
      'Ultra-luxury high-altitude penthouse with three opulent master suites, executive dining salon, chef island kitchen, and wraparound sky terrace.',
    placementHighlights: [
      'Three lavish master suites with spa-grade bathrooms',
      'Vast panoramic family salon with sky windows',
      'Executive banquet dining hall with island kitchen',
      'Dedicated service & maid quarters',
      'Wraparound private sky terrace',
    ],
    towerPinTopPercent: 18,
  },
  {
    id: '4bed-penthouse',
    title: '4 Bed Pent House',
    type: 'Presidential',
    netArea: 'On Call',
    grossArea: 'On Call',
    image: '/projects/burj-quaid/units/4bed-penthouse-oncall.png',
    description:
      "Pakistan's apex crown penthouse: four palatial suites, dual reception salons, grand banquet hall, butler pantry, and 360° sky terrace.",
    placementHighlights: [
      'Four palatial bedroom suites with designer en-suites',
      'Dual formal reception salons & entertainment lounge',
      'Banquet dining hall with butler pantry & chef kitchen',
      'Complete private service quarters',
      'Commanding 360° horizon views across DHA City',
    ],
    towerPinTopPercent: 10,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// 3D Interactive Floor Plan Viewer Modal
// ─────────────────────────────────────────────────────────────────────────────
function FloorPlanViewer3D({
  unit,
  onClose,
}: {
  unit: UnitPlan;
  onClose: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  // 3D Rotation state
  const [rotateX, setRotateX] = useState(-15); // slight top-down perspective
  const [rotateZ, setRotateZ] = useState(0);
  const [scale, setScale] = useState(1.2); // 20% zoomed in by default for crisp detail
  const [translateX, setTranslateX] = useState(0);
  const [translateY, setTranslateY] = useState(0);
  const [is3D, setIs3D] = useState(false);

  // Drag state
  const isDragging = useRef(false);
  const isPanning = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });
  const lastTouches = useRef<React.TouchList | null>(null);
  const lastPinchDist = useRef<number | null>(null);

  const reset = useCallback(() => {
    setRotateX(-15);
    setRotateZ(0);
    setScale(1.2);
    setTranslateX(0);
    setTranslateY(0);
  }, []);

  // ── Mouse drag for 3D rotate (left button) or pan (right button / middle) ──
  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    if (e.button === 2 || e.button === 1) {
      isPanning.current = true;
    } else {
      isDragging.current = true;
    }
    lastMouse.current = { x: e.clientX, y: e.clientY };
  };

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging.current && !isPanning.current) return;
      const dx = e.clientX - lastMouse.current.x;
      const dy = e.clientY - lastMouse.current.y;
      lastMouse.current = { x: e.clientX, y: e.clientY };

      if (isPanning.current) {
        setTranslateX((p) => p + dx);
        setTranslateY((p) => p + dy);
      } else if (is3D) {
        setRotateZ((p) => p + dx * 0.3);
        setRotateX((p) => Math.min(0, Math.max(-75, p - dy * 0.3)));
      } else {
        setTranslateX((p) => p + dx);
        setTranslateY((p) => p + dy);
      }
    },
    [is3D]
  );

  const onMouseUp = useCallback(() => {
    isDragging.current = false;
    isPanning.current = false;
  }, []);

  // ── Scroll to zoom ──
  const onWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    setScale((s) => Math.min(5, Math.max(0.3, s - e.deltaY * 0.001)));
  }, []);

  // ── Touch: single finger = rotate, two fingers = pinch zoom + pan ──
  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      lastPinchDist.current = Math.hypot(
        e.touches[1].clientX - e.touches[0].clientX,
        e.touches[1].clientY - e.touches[0].clientY
      );
    }
    lastTouches.current = e.touches;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (e.cancelable) e.preventDefault();
    if (e.touches.length === 2 && lastPinchDist.current !== null) {
      const dist = Math.hypot(
        e.touches[1].clientX - e.touches[0].clientX,
        e.touches[1].clientY - e.touches[0].clientY
      );
      const delta = dist - lastPinchDist.current;
      lastPinchDist.current = dist;
      setScale((s) => Math.min(5, Math.max(0.3, s + delta * 0.005)));

      // Pan: midpoint movement
      if (lastTouches.current && lastTouches.current.length === 2) {
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        const prevMidX =
          (lastTouches.current[0].clientX + lastTouches.current[1].clientX) / 2;
        const prevMidY =
          (lastTouches.current[0].clientY + lastTouches.current[1].clientY) / 2;
        setTranslateX((p) => p + midX - prevMidX);
        setTranslateY((p) => p + midY - prevMidY);
      }
    } else if (e.touches.length === 1 && lastTouches.current) {
      const dx = e.touches[0].clientX - lastTouches.current[0].clientX;
      const dy = e.touches[0].clientY - lastTouches.current[0].clientY;
      if (is3D) {
        setRotateZ((p) => p + dx * 0.4);
        setRotateX((p) => Math.min(0, Math.max(-75, p - dy * 0.4)));
      } else {
        setTranslateX((p) => p + dx);
        setTranslateY((p) => p + dy);
      }
    }
    lastTouches.current = e.touches;
  };

  // Attach global listeners
  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    const el = containerRef.current;
    if (el) el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      if (el) el.removeEventListener('wheel', onWheel);
    };
  }, [onMouseMove, onMouseUp, onWheel]);

  // ESC to close
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Prevent body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const perspectiveStyle: React.CSSProperties = {
    perspective: '1200px',
    perspectiveOrigin: '50% 50%',
  };

  const imgTransform = is3D
    ? `translate(${translateX}px, ${translateY}px) scale(${scale}) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg)`
    : `translate(${translateX}px, ${translateY}px) scale(${scale})`;

  return (
    <div className="fixed inset-0 z-[10000] flex flex-col" style={{ background: 'radial-gradient(ellipse at 50% 40%, #0D1B2A 0%, #060B11 60%, #030609 100%)' }}>
      {/* ── Top Control Bar ── */}
      <div className="relative z-20 flex flex-col sm:flex-row sm:items-center justify-between px-3 sm:px-8 py-3 sm:py-4 bg-gradient-to-b from-black/95 via-black/85 to-transparent border-b border-white/10 shrink-0 gap-2 sm:gap-0">
        {/* Unit Info */}
        <div className="min-w-0">
          <h2 className="text-base sm:text-xl font-extrabold text-white font-manrope leading-tight truncate">
            {unit.title}&nbsp;
            <span className="text-gold text-sm font-semibold">({unit.type})</span>
          </h2>
          <p className="text-[11px] text-white/60">
            Net <span className="text-white font-semibold">{unit.netArea}</span>
            &nbsp;·&nbsp;Gross <span className="text-white font-semibold">{unit.grossArea}</span>
          </p>
        </div>

        {/* Controls: 3D toggle, zoom, reset, reserve, close */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          {/* 3D Mode Toggle */}
          <button
            onClick={() => { setIs3D(!is3D); reset(); }}
            className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border text-[11px] sm:text-xs font-semibold transition-all ${
              is3D
                ? 'bg-gold text-navy-950 border-gold shadow-md'
                : 'bg-white/10 text-white/80 border-white/20 hover:border-gold hover:text-gold'
            }`}
            title="Toggle 3D Perspective Mode"
          >
            <Move3D className="w-3.5 h-3.5" />
            {is3D ? '3D ON' : '3D OFF'}
          </button>

          {/* Zoom In */}
          <button
            onClick={() => setScale((s) => Math.min(5, s + 0.3))}
            className="p-1.5 sm:p-2 rounded-lg bg-white/10 text-white hover:bg-gold hover:text-navy-950 border border-white/15 transition-all"
            title="Zoom In"
          ><ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></button>

          {/* Zoom Out */}
          <button
            onClick={() => setScale((s) => Math.max(0.3, s - 0.3))}
            className="p-1.5 sm:p-2 rounded-lg bg-white/10 text-white hover:bg-gold hover:text-navy-950 border border-white/15 transition-all"
            title="Zoom Out"
          ><ZoomOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></button>

          {/* Reset View */}
          <button
            onClick={reset}
            className="p-1.5 sm:p-2 rounded-lg bg-white/10 text-white hover:bg-gold hover:text-navy-950 border border-white/15 transition-all"
            title="Reset View"
          ><RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></button>

          {/* WhatsApp Reserve */}
          <a
            href={`https://wa.me/${contactDetails.whatsappNumber}?text=Interested%20in%20Burj%20Quaid%20${encodeURIComponent(unit.title)}%20(${encodeURIComponent(unit.type)})%20Net%20${encodeURIComponent(unit.netArea)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold border border-emerald-400/30 transition-all shadow-lg"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Reserve
          </a>

          {/* ✕ Close Button */}
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2.5 rounded-xl bg-red-600/80 hover:bg-red-500 text-white border border-red-400/30 transition-all shadow-lg"
            title="Close (Esc)"
            aria-label="Close floor plan viewer"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {/* ── 3D Canvas Area ── */}
      <div
        ref={containerRef}
        className="flex-1 flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none touch-none"
        style={{ ...perspectiveStyle, background: 'transparent' }}
        onMouseDown={onMouseDown}
        onContextMenu={(e) => e.preventDefault()}
        onTouchStart={onTouchStart}
        onTouchMove={(e) => { onTouchMove(e); }}
      >
        {/* Floor Plan Image with 3D transform */}
        <div
          style={{
            transform: imgTransform,
            transformStyle: 'preserve-3d',
            transition: isDragging.current ? 'none' : 'transform 0.05s ease-out',
            maxWidth: '94vw',
            maxHeight: '70vh',
            position: 'relative',
            width: 'min(900px, 94vw)',
            height: 'min(500px, 55vh)',
          }}
        >
          <Image
            src={unit.image}
            alt={`${unit.title} ${unit.type} 4K 3D Placement Map`}
            fill
            className="object-contain pointer-events-none"
            priority
            quality={100}
            sizes="100vw"
          />

          {/* Optional 3D floor shadow plane */}
          {is3D && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transformStyle: 'preserve-3d',
                transform: 'translateZ(-2px)',
                boxShadow: '0 40px 120px rgba(0,0,0,0.9)',
                pointerEvents: 'none',
              }}
            />
          )}
        </div>
      </div>

      {/* ── Bottom Helper / Interaction Hints ── */}
      <div className="relative z-20 flex flex-col sm:flex-row items-center justify-between px-3 sm:px-8 py-2.5 sm:py-3 bg-black/80 border-t border-white/10 shrink-0 gap-1.5 sm:gap-2">
        <div className="flex items-center flex-wrap gap-2 sm:gap-4 text-[10px] sm:text-[11px] text-white/50 font-mono">
          <span>🖱️ Drag — Pan/Rotate</span>
          <span>Scroll — Zoom</span>
          <span className="hidden sm:inline">📱 Pinch — Zoom</span>
          <span className="text-gold/80 hidden sm:inline">ESC — Close</span>
        </div>
        {/* WhatsApp mobile button */}
        <a
          href={`https://wa.me/${contactDetails.whatsappNumber}?text=Interested%20in%20Burj%20Quaid%20${encodeURIComponent(unit.title)}%20(${encodeURIComponent(unit.type)})%20Net%20${encodeURIComponent(unit.netArea)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="sm:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold w-full justify-center"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          Reserve {unit.title} ({unit.type})
        </a>
        {/* Desktop placement highlights bar */}
        <div className="hidden sm:flex items-center gap-3 overflow-x-auto">
          {unit.placementHighlights.slice(0, 3).map((h, i) => (
            <span key={i} className="flex items-center gap-1 text-[11px] text-white/70 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
              {h}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Tower Floor Explorer Component
// ─────────────────────────────────────────────────────────────────────────────
export function BurjQuaidTowerFloorExplorer() {
  const [hoveredUnit, setHoveredUnit] = useState<UnitPlan | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<UnitPlan>(BURJ_QUAID_UNITS[0]); // default to first unit so mobile is never empty
  const [openUnit, setOpenUnit] = useState<UnitPlan | null>(null); // triggers 3D modal

  const handlePinClick = (unit: UnitPlan) => {
    setSelectedUnit(unit);
    setOpenUnit(unit);
  };

  return (
    <section className="relative w-full my-8">
      {/* 3D Floor Plan Modal */}
      {openUnit && (
        <FloorPlanViewer3D unit={openUnit} onClose={() => setOpenUnit(null)} />
      )}

      {/* ── Main Container ── */}
      <div className="relative w-full rounded-2xl overflow-hidden bg-[#070C14] text-white border border-gold/40 shadow-2xl">

        {/* ── HEADER ── */}
        <div className="relative z-30 flex items-center justify-between px-4 sm:px-8 py-4 sm:py-5 bg-gradient-to-b from-[#070C14]/95 via-[#070C14]/80 to-transparent backdrop-blur-md border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold shrink-0">
              <Building className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xs sm:text-base uppercase tracking-[0.25em] font-extrabold text-gold font-manrope">
                  BURJ QUAID
                </h2>
                <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-gold/15 text-gold border border-gold/30">
                  82 STOREYS · 941 FEET
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-white/60 font-light">
                <span className="hidden sm:inline">Click any floor marker to view the 4K 3D unit plan</span>
                <span className="sm:hidden">Tap a floor to view 3D unit plan</span>
              </p>
            </div>
          </div>
          <span className="hidden lg:flex items-center gap-1.5 text-xs text-white/50 italic px-3 py-1.5 bg-white/5 rounded-lg border border-white/10">
            <Layers className="w-3.5 h-3.5 text-gold" />
            Click floor pin → instant 3D map
          </span>
        </div>

        {/* ════════════════════════════════════════════
            DESKTOP LAYOUT  (lg+): tower left, card right
        ════════════════════════════════════════════ */}
        <div className="hidden lg:flex relative w-full h-[850px] flex-row items-center justify-between p-8 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#132238]/60 via-[#070C14] to-[#04070B] pointer-events-none" />

          {/* Tower */}
          <div className="relative flex-1 h-full flex items-center justify-center">
            <div className="relative h-[760px] w-[428px] max-w-full rounded-2xl overflow-hidden shadow-2xl border border-gold/40 bg-black/40">
              <Image src="/projects/burj-quaid-flagship.jpg" alt="Burj Quaid Tower" fill className="object-cover object-center" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070C14]/90 via-transparent to-[#070C14]/30 pointer-events-none" />

              {BURJ_QUAID_UNITS.map((unit) => {
                const isHovered = hoveredUnit?.id === unit.id;
                return (
                  <button
                    key={unit.id}
                    onClick={() => setOpenUnit(unit)}
                    onMouseEnter={() => setHoveredUnit(unit)}
                    onMouseLeave={() => setHoveredUnit(null)}
                    style={{ top: `${unit.towerPinTopPercent}%` }}
                    className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-2 transition-all duration-200 group ${isHovered ? 'scale-110 z-30' : 'hover:scale-105'}`}
                  >
                    <span className="relative flex h-5 w-5 items-center justify-center shrink-0">
                      {isHovered && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />}
                      <span className={`relative inline-flex rounded-full h-3.5 w-3.5 border-2 transition-colors ${isHovered ? 'bg-gold border-white shadow-[0_0_15px_#C5A572]' : 'bg-white/50 border-gold group-hover:bg-gold'}`} />
                    </span>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-md backdrop-blur-md transition-all whitespace-nowrap shadow-xl border ${isHovered ? 'bg-gold text-navy-950 border-white font-bold' : 'bg-[#070C14]/85 text-white/90 border-white/20 group-hover:border-gold group-hover:text-gold'}`}>
                      {unit.title} · {unit.type}
                      {isHovered && <span className="ml-1.5 inline-flex items-center gap-0.5"><ZoomIn className="w-3 h-3" /> View</span>}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Info Card */}
          <div className="w-[420px] shrink-0 pl-8 z-20">
            {hoveredUnit ? (
              <div className="bg-[#0C1422]/95 backdrop-blur-xl border border-gold/50 rounded-2xl p-6 shadow-2xl space-y-4">
                <div>
                  <h3 className="text-2xl font-extrabold text-white font-manrope">{hoveredUnit.title}</h3>
                  <span className="inline-block px-2.5 py-0.5 rounded bg-gold/20 text-gold text-xs font-semibold mt-1">{hoveredUnit.type}</span>
                  <p className="text-xs text-white/70 mt-2.5 leading-relaxed">{hoveredUnit.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-3 bg-black/40 p-3.5 rounded-xl border border-white/10">
                  <div>
                    <span className="text-[10px] uppercase text-white/50 font-semibold block">Net Area</span>
                    <span className="text-base font-bold text-gold font-mono">{hoveredUnit.netArea}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-white/50 font-semibold block">Gross Area</span>
                    <span className="text-base font-bold text-white font-mono">{hoveredUnit.grossArea}</span>
                  </div>
                </div>
                <div className="space-y-1.5">
                  {hoveredUnit.placementHighlights.slice(0, 3).map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-white/80">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" /><span>{h}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setOpenUnit(hoveredUnit)}
                  className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-gold to-gold text-navy-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-gold/25 group"
                >
                  <span>Open 3D Floor Plan</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ) : (
              <div className="bg-[#0C1422]/70 backdrop-blur-xl border border-white/15 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                  <Layers className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/80">Hover any floor marker</p>
                  <p className="text-xs text-white/50 mt-1">to view the full 4K 3D placement map</p>
                </div>
                <div className="pt-2 space-y-2 w-full">
                  {BURJ_QUAID_UNITS.slice(0, 4).map((unit) => (
                    <button key={unit.id} onClick={() => setOpenUnit(unit)}
                      className="w-full text-left px-3 py-2 rounded-lg bg-white/5 hover:bg-gold/15 hover:border-gold/40 border border-white/10 text-xs text-white/70 hover:text-gold transition-all flex items-center justify-between">
                      <span>{unit.title} ({unit.type})</span>
                      <span className="text-white/40 font-mono">{unit.netArea}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ════════════════════════════════════════════
            MOBILE LAYOUT  (<lg): stacked, clean & beautiful
        ════════════════════════════════════════════ */}
        <div className="lg:hidden relative flex flex-col">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#132238]/80 via-[#070C14] to-[#04070B] pointer-events-none" />

          {/* Mobile Tower — centered, majestic, clear, NO overlapping text tags */}
          <div className="relative w-full flex flex-col items-center justify-center px-4 pt-4 pb-2">
            <div
              onClick={() => setOpenUnit(selectedUnit)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setOpenUnit(selectedUnit);
                }
              }}
              aria-label={`Open ${selectedUnit.title} (${selectedUnit.type}) 3D floor plan`}
              className="relative h-[440px] w-[250px] max-w-[85vw] rounded-2xl overflow-hidden shadow-2xl border border-gold/40 bg-black/60 cursor-pointer group"
            >
              <Image
                src="/projects/burj-quaid-flagship.jpg"
                alt="Burj Quaid Tower"
                fill
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070C14]/90 via-transparent to-[#070C14]/20 pointer-events-none" />

              {/* Subtle bottom-right Click to View pill (clear of top penthouse pins) */}
              <div className="absolute bottom-3 right-3 z-20 px-2.5 py-1 rounded-full bg-[#070C14]/85 backdrop-blur-md border border-gold/40 text-gold text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 pointer-events-none shadow-lg">
                <ZoomIn className="w-3 h-3" />
                <span>Click to View</span>
              </div>

              {/* Active Floor Glowing Golden Scanner Line */}
              {selectedUnit && (
                <div
                  style={{ top: `${selectedUnit.towerPinTopPercent}%` }}
                  className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent shadow-[0_0_15px_#C5A572] z-10 transition-all duration-300 pointer-events-none"
                />
              )}

              {/* Single Active Floating Floor Badge (clickable to open 3D modal) */}
              {selectedUnit && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenUnit(selectedUnit);
                  }}
                  style={{ top: `${selectedUnit.towerPinTopPercent}%` }}
                  className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 transition-all duration-300 active:scale-95"
                >
                  <span className="px-3 py-1 rounded-full bg-gold text-navy-950 font-extrabold text-[11px] shadow-[0_0_20px_rgba(197,165,114,0.9)] border border-white flex items-center gap-1.5 whitespace-nowrap uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-navy-950 animate-ping" />
                    {selectedUnit.title} ({selectedUnit.type})
                    <ZoomIn className="w-3 h-3 shrink-0" />
                  </span>
                </button>
              )}

              {/* Touch Pins on Tower Edge — tap directly opens 3D modal like desktop */}
              {BURJ_QUAID_UNITS.map((unit) => {
                const isSelected = selectedUnit?.id === unit.id;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePinClick(unit);
                    }}
                    style={{ top: `${unit.towerPinTopPercent}%`, left: '16px' }}
                    className={`absolute -translate-y-1/2 z-20 flex items-center justify-center p-2 group transition-all duration-200 ${
                      isSelected ? 'scale-125 z-30' : ''
                    }`}
                    aria-label={`View ${unit.title} (${unit.type}) 3D plan`}
                  >
                    <span className="relative flex h-5 w-5 items-center justify-center">
                      {isSelected && (
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-80" />
                      )}
                      <span
                        className={`relative inline-flex rounded-full h-3.5 w-3.5 border-2 shadow-lg transition-all ${
                          isSelected
                            ? 'bg-gold border-white shadow-[0_0_12px_#C5A572]'
                            : 'bg-white/60 border-gold/80 hover:bg-gold'
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] text-white/50 text-center mt-2.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              Tap Burj Quaid or any floor marker to open 3D view
            </p>
          </div>

          {/* Mobile Horizontal Carousel of 7 Unit Plans */}
          <div className="px-3 py-2">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {BURJ_QUAID_UNITS.map((unit) => {
                const isSelected = selectedUnit?.id === unit.id;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => {
                      if (selectedUnit?.id === unit.id) {
                        setOpenUnit(unit);
                      } else {
                        setSelectedUnit(unit);
                      }
                    }}
                    className={`shrink-0 px-3.5 py-2.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-gold text-navy-950 border-gold shadow-lg shadow-gold/25 font-bold scale-[1.02]'
                        : 'bg-[#0C1422]/90 text-white/80 border-white/15 hover:border-gold/40'
                    }`}
                  >
                    <div className="text-xs font-bold whitespace-nowrap">{unit.title}</div>
                    <div className="text-[10px] opacity-75 whitespace-nowrap flex items-center gap-1.5 mt-0.5">
                      <span>{unit.type}</span>
                      <span>•</span>
                      <span className="font-mono">{unit.netArea}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Bottom Card — Always shows active unit with rich details & 3D CTA */}
          {selectedUnit && (
            <div className="relative mx-3 mb-3 bg-[#0C1422]/95 backdrop-blur-2xl border border-gold/50 rounded-2xl shadow-2xl overflow-hidden">
              {/* Gold top accent line */}
              <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-gold to-transparent" />

              <div className="p-5 space-y-4">
                {/* Title row */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-extrabold text-white font-manrope leading-tight">
                      {selectedUnit.title}
                    </h3>
                    <span className="inline-block px-2.5 py-0.5 rounded bg-gold/20 text-gold text-xs font-semibold mt-1">
                      {selectedUnit.type}
                    </span>
                  </div>
                </div>

                {/* Area metrics */}
                <div className="grid grid-cols-2 gap-3 bg-black/40 p-3 rounded-xl border border-white/10">
                  <div>
                    <span className="text-[10px] uppercase text-white/50 font-semibold block">Net Area</span>
                    <span className="text-lg font-bold text-gold font-mono">{selectedUnit.netArea}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-white/50 font-semibold block">Gross Area</span>
                    <span className="text-lg font-bold text-white font-mono">{selectedUnit.grossArea}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-white/70 leading-relaxed">{selectedUnit.description}</p>

                {/* Key features */}
                <div className="space-y-1.5">
                  {selectedUnit.placementHighlights.slice(0, 3).map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-white/80">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* CTA row */}
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => setOpenUnit(selectedUnit)}
                    className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-gold to-gold text-navy-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-gold/25"
                  >
                    <span>View 3D Floor Plan</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={`https://wa.me/${contactDetails.whatsappNumber}?text=Interested%20in%20Burj%20Quaid%20${encodeURIComponent(selectedUnit.title)}%20(${encodeURIComponent(selectedUnit.type)})%20Net%20${encodeURIComponent(selectedUnit.netArea)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center transition-all shadow-lg"
                    aria-label="Reserve via WhatsApp"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Bottom Quick Ribbon (desktop) ── */}
        <div className="hidden lg:flex relative z-20 px-8 py-3 bg-black/85 backdrop-blur-md border-t border-white/10 items-center gap-3 overflow-x-auto">
          <span className="text-[11px] uppercase tracking-widest text-gold font-bold font-mono whitespace-nowrap">
            Quick Access:
          </span>
          {BURJ_QUAID_UNITS.map((unit) => (
            <button key={unit.id} onClick={() => setOpenUnit(unit)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border bg-white/5 border-white/10 text-white/70 hover:bg-gold/20 hover:text-gold hover:border-gold/40 flex items-center gap-1.5">
              <ArrowRight className="w-3 h-3" />
              {unit.title} <span className="opacity-60">({unit.type})</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

