'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (!images || images.length === 0) return null;

  return (
    <div className="space-y-4">
      {/* Primary Showcase View */}
      <div className="relative aspect-[16/9] rounded-sm overflow-hidden bg-navy-950 border border-black/10 dark:border-white/10 shadow-lg">
        <Image
          src={images[selectedIdx]}
          alt={`${title} - Architectural View ${selectedIdx + 1}`}
          fill
          priority
          unoptimized={images[selectedIdx].endsWith('.avif')}
          sizes="(max-width: 1024px) 100vw, 65vw"
          className="object-cover transition-opacity duration-500"
        />
        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-navy-950/80 backdrop-blur-sm text-[10px] text-white/80 font-mono">
          {selectedIdx + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails Row */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              aria-label={`View photo ${idx + 1}`}
              className={`relative aspect-[16/10] rounded-sm overflow-hidden border transition-all ${
                selectedIdx === idx
                  ? 'border-gold ring-1 ring-gold shadow-md'
                  : 'border-black/10 dark:border-white/10 opacity-70 hover:opacity-100'
              }`}
            >
              <Image
                src={img}
                alt={`${title} thumbnail ${idx + 1}`}
                fill
                unoptimized={img.endsWith('.avif')}
                sizes="15vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
