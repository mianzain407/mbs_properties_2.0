'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ExternalLink, Play } from 'lucide-react';
import { SocialIcon } from '@/components/social/SocialLinks';
import { MbsYouTubeVideo, YOUTUBE_CHANNEL } from '@/data/videos';
import { legalCredentials } from '@/data/navigation';

interface YouTubeBriefingSectionProps {
  videos: MbsYouTubeVideo[];
  eyebrow?: string;
  heading?: string;
  darkSurface?: boolean;
}

/**
 * Lazy-loaded YouTube Shorts / Video briefing showcase with VideoObject JSON-LD schema.
 * Renders lightweight thumbnail facades until clicked so initial page load stays instant.
 */
export function YouTubeBriefingSection({
  videos,
  eyebrow = 'Official YouTube Walkthroughs',
  heading = 'Watch On-Ground Project Briefings',
  darkSurface = false,
}: YouTubeBriefingSectionProps) {
  const [playingIds, setPlayingIds] = useState<Record<string, boolean>>({});

  if (videos.length === 0) return null;

  const videoSchema = {
    '@context': 'https://schema.org',
    '@graph': videos.map((v) => ({
      '@type': 'VideoObject',
      name: v.title,
      description: v.summary,
      thumbnailUrl: v.thumbnailUrl,
      contentUrl: v.watchUrl,
      embedUrl: `https://www.youtube.com/embed/${v.id}`,
      uploadDate: '2026-12-16',
      publisher: {
        '@type': 'Organization',
        name: legalCredentials.legalEntityName,
        url: 'https://www.mbsproperties.co',
      },
    })),
  };

  return (
    <div
      className={`rounded-2xl border p-6 sm:p-8 shadow-lg ${
        darkSurface
          ? 'bg-[#0B1F33] border-gold/35 text-white'
          : 'bg-white dark:bg-[#0B1F33] border-black/10 dark:border-gold/30 text-navy dark:text-ivory'
      }`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-black/10 dark:border-white/10">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] font-bold text-gold mb-1">
            <SocialIcon platform="youtube" className="w-3.5 h-3.5 text-red-500" />
            <span>{eyebrow}</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold font-manrope">{heading}</h2>
        </div>

        <a
          href={YOUTUBE_CHANNEL.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold uppercase tracking-wider shrink-0 transition-colors shadow"
        >
          <SocialIcon platform="youtube" className="w-4 h-4" />
          <span>Subscribe {YOUTUBE_CHANNEL.handle}</span>
        </a>
      </div>

      <div
        className={`mt-6 grid gap-6 ${
          videos.length === 1
            ? 'grid-cols-1 lg:grid-cols-12 items-center'
            : videos.length === 2
              ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto'
              : videos.length === 4
                ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {videos.map((video) => {
          const isPlaying = Boolean(playingIds[video.id]);

          const playerCard = (
            <div className="relative mx-auto w-full max-w-[300px] aspect-[9/16] rounded-2xl overflow-hidden bg-black border border-gold/40 shadow-xl">
              {isPlaying ? (
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayingIds((prev) => ({ ...prev, [video.id]: true }))}
                  aria-label={`Play video: ${video.title}`}
                  className="relative w-full h-full group block text-left"
                >
                  <Image
                    src={video.thumbnailUrl}
                    alt={video.title}
                    fill
                    unoptimized={true}
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 text-gold text-[10px] font-bold uppercase tracking-wider border border-gold/40">
                    YouTube Briefing
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full bg-gold/95 group-hover:bg-gold text-navy-950 flex items-center justify-center shadow-[0_0_25px_rgba(200,164,93,0.7)] transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="text-[11px] font-bold text-gold uppercase tracking-wider">
                      {video.projectLabel}
                    </p>
                    <p className="text-xs font-extrabold line-clamp-2 mt-0.5 leading-snug">
                      {video.title}
                    </p>
                  </div>
                </button>
              )}
            </div>
          );

          if (videos.length === 1) {
            return (
              <React.Fragment key={video.id}>
                <div className="lg:col-span-5">{playerCard}</div>
                <div className="lg:col-span-7 space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold text-[10px] font-extrabold uppercase tracking-wider">
                    {video.projectLabel}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-manrope leading-snug">
                    {video.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      darkSurface ? 'text-white/75' : 'text-neutral-600 dark:text-white/75'
                    }`}
                  >
                    {video.summary}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setPlayingIds((prev) => ({ ...prev, [video.id]: true }))}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold hover:bg-gold-400 text-navy-950 text-xs font-extrabold uppercase tracking-wider transition-colors"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>Watch Here</span>
                    </button>
                    <a
                      href={video.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider border transition-colors ${
                        darkSurface
                          ? 'bg-white/10 hover:bg-white/15 text-white border-white/15'
                          : 'bg-black/5 dark:bg-white/10 hover:bg-black/10 text-navy dark:text-white border-black/10 dark:border-white/15'
                      }`}
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-gold" />
                      <span>Open on YouTube</span>
                    </a>
                  </div>
                </div>
              </React.Fragment>
            );
          }

          return (
            <div key={video.id} className="space-y-3">
              {playerCard}
              <div className="text-center space-y-1">
                <h3 className="text-sm font-bold line-clamp-2">{video.title}</h3>
                <a
                  href={video.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-gold hover:underline"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
