import React from 'react';
import { fetchYouTubeSlotVideo, YouTubeSlotKey } from '@/lib/youtube';
import { YouTubeBriefingSection } from '@/components/media/YouTubeBriefingSection';

interface DynamicYouTubeSlotProps {
  slotKey: YouTubeSlotKey;
  eyebrow?: string;
  heading?: string;
  darkSurface?: boolean;
  className?: string;
  sectionClassName?: string;
}

/**
 * Conditionally renders a single YouTube video briefing section for a named slot
 * from Supabase (`youtube_video_slots`). Renders nothing if no active URL is configured.
 */
export async function DynamicYouTubeSlot({
  slotKey,
  eyebrow,
  heading,
  darkSurface = false,
  className = '',
  sectionClassName,
}: DynamicYouTubeSlotProps) {
  const video = await fetchYouTubeSlotVideo(slotKey);
  if (!video) return null;

  const content = (
    <div className={className}>
      <YouTubeBriefingSection
        videos={[video]}
        eyebrow={eyebrow}
        heading={heading || video.title}
        darkSurface={darkSurface}
      />
    </div>
  );

  if (sectionClassName) {
    return (
      <section className={sectionClassName}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{content}</div>
      </section>
    );
  }

  return content;
}
