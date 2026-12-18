'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Building2, Expand, X } from 'lucide-react';

interface InventoryDetailGalleryProps {
  title: string;
  society: string;
  photos: string[];
}

/**
 * Interactive property photo gallery for /inventory/[slug] with thumbnail switcher
 * and scroll-locked lightbox view.
 */
export function InventoryDetailGallery({ title, society, photos }: InventoryDetailGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [lightboxOpen]);

  if (photos.length === 0) {
    return (
      <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-gradient-to-br from-[#071526] to-[#0E2744] border border-gold/30 flex flex-col items-center justify-center text-white/75">
        <Building2 className="w-12 h-12 text-gold mb-2" />
        <span className="text-sm font-bold uppercase tracking-widest text-gold">{society}</span>
      </div>
    );
  }

  const currentPhoto = photos[activeIndex] || photos[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-[#06121F] border border-black/10 dark:border-gold/30 shadow-xl group">
        <Image
          src={currentPhoto}
          alt={title}
          fill
          unoptimized={true}
          priority
          className="object-cover object-center"
        />
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/75 hover:bg-gold text-white hover:text-navy-950 text-xs font-bold uppercase tracking-wider border border-white/20 backdrop-blur-md transition-colors"
        >
          <Expand className="w-3.5 h-3.5" />
          <span>Full View</span>
        </button>
      </div>

      {photos.length > 1 && (
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
          {photos.map((photo, idx) => (
            <button
              key={photo}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative w-24 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                idx === activeIndex
                  ? 'border-gold scale-[1.03] shadow-md'
                  : 'border-black/10 dark:border-white/10 opacity-70 hover:opacity-100'
              }`}
            >
              <Image src={photo} alt="" fill unoptimized={true} className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {lightboxOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 overscroll-contain"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen photo"
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-gold text-white hover:text-navy-950 flex items-center justify-center border border-white/20"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="relative w-full max-w-6xl h-[82vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={currentPhoto}
              alt={title}
              fill
              unoptimized={true}
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
