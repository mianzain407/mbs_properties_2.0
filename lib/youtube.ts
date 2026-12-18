import { unstable_noStore as noStore } from 'next/cache';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import { MbsYouTubeVideo } from '@/data/videos';

export type YouTubeSlotKey =
  | 'etihad-town'
  | 'urban-city'
  | 'abs-developers'
  | 'commercial'
  | 'overseas-desk'
  | 'lifestyle'
  | 'world-of-mbs';

export interface YouTubeVideoSlotRow {
  slot_key: YouTubeSlotKey | string;
  display_name: string;
  page_path: string;
  youtube_url: string | null;
  video_title: string | null;
  video_summary: string | null;
  is_active: boolean;
  sort_order: number;
  updated_at: string;
}

/**
 * Extracts a clean 11-character YouTube video ID from Shorts, standard watch,
 * youtu.be, or embed URLs (ignoring tracking parameters like ?si=...).
 */
export function extractYouTubeVideoId(rawUrl: string | null | undefined): {
  id: string;
  isShort: boolean;
} | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
  if (shortsMatch) {
    return { id: shortsMatch[1], isShort: true };
  }

  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) {
    return { id: watchMatch[1], isShort: false };
  }

  const shortLinkMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortLinkMatch) {
    return { id: shortLinkMatch[1], isShort: false };
  }

  const embedMatch = trimmed.match(/youtube(?:-nocookie)?\.com\/embed\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch) {
    return { id: embedMatch[1], isShort: false };
  }

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return { id: trimmed, isShort: true };
  }

  return null;
}

export function mapSlotRowToVideo(row: YouTubeVideoSlotRow): MbsYouTubeVideo | null {
  if (!row.is_active) return null;
  const parsed = extractYouTubeVideoId(row.youtube_url);
  if (!parsed) return null;

  return {
    id: parsed.id,
    projectKey: (row.slot_key as MbsYouTubeVideo['projectKey']) || 'abs-developers',
    title: row.video_title?.trim() || `${row.display_name} Official Video Briefing | MBS Properties`,
    projectLabel: `${row.display_name} • MBS Official Briefing`,
    summary:
      row.video_summary?.trim() ||
      `Official on-ground video walkthrough and advisory briefing for ${row.display_name} by MBS PROPERTIES (PRIVATE) LIMITED.`,
    watchUrl: parsed.isShort
      ? `https://www.youtube.com/shorts/${parsed.id}`
      : `https://www.youtube.com/watch?v=${parsed.id}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${parsed.id}?autoplay=1&rel=0`,
    thumbnailUrl: `https://i.ytimg.com/vi/${parsed.id}/hqdefault.jpg`,
    isShort: parsed.isShort,
  };
}

/**
 * Fetches a single named YouTube video slot from Supabase.
 * Returns null if the slot is disabled, missing, or has no valid YouTube URL.
 */
export async function fetchYouTubeSlotVideo(
  slotKey: YouTubeSlotKey
): Promise<MbsYouTubeVideo | null> {
  noStore();
  if (!isSupabaseConfigured()) return null;

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('youtube_video_slots')
      .select('*')
      .eq('slot_key', slotKey)
      .eq('is_active', true)
      .maybeSingle();

    if (error || !data) return null;
    return mapSlotRowToVideo(data as YouTubeVideoSlotRow);
  } catch {
    return null;
  }
}
