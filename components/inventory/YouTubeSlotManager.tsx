'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, ExternalLink, Loader2, Save, Trash2, X } from 'lucide-react';
import { getSupabaseClient } from '@/lib/supabase';
import { extractYouTubeVideoId, YouTubeVideoSlotRow } from '@/lib/youtube';
import { SocialIcon } from '@/components/social/SocialLinks';

/**
 * Admin CRUD manager for `youtube_video_slots`.
 * Lets the admin paste, update, toggle, or clear YouTube links per named page slot.
 */
export function YouTubeSlotManager() {
  const [slots, setSlots] = useState<YouTubeVideoSlotRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadSlots = useCallback(async () => {
    setLoading(true);
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('youtube_video_slots')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) {
      setFeedback({ type: 'error', text: `Failed to load video slots: ${error.message}` });
    } else {
      setSlots((data ?? []) as YouTubeVideoSlotRow[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadSlots();
  }, [loadSlots]);

  const updateField = <K extends keyof YouTubeVideoSlotRow>(
    slotKey: string,
    field: K,
    value: YouTubeVideoSlotRow[K]
  ) => {
    setSlots((prev) =>
      prev.map((row) => (row.slot_key === slotKey ? { ...row, [field]: value } : row))
    );
  };

  const handleSaveSlot = async (slot: YouTubeVideoSlotRow) => {
    const cleanUrl = slot.youtube_url?.trim() || null;
    if (cleanUrl && !extractYouTubeVideoId(cleanUrl)) {
      setFeedback({
        type: 'error',
        text: `Invalid YouTube link for "${slot.display_name}". Paste a valid youtube.com/shorts/... or youtube.com/watch?v=... link, or clear it to hide the section.`,
      });
      return;
    }

    setSavingKey(slot.slot_key);
    setFeedback(null);

    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('youtube_video_slots')
      .update({
        youtube_url: cleanUrl,
        video_title: slot.video_title?.trim() || null,
        video_summary: slot.video_summary?.trim() || null,
        is_active: slot.is_active,
      })
      .eq('slot_key', slot.slot_key)
      .select()
      .single();

    if (error) {
      setFeedback({ type: 'error', text: `Save failed: ${error.message}` });
    } else if (data) {
      setSlots((prev) =>
        prev.map((row) => (row.slot_key === slot.slot_key ? (data as YouTubeVideoSlotRow) : row))
      );
      setFeedback({
        type: 'success',
        text: cleanUrl
          ? `"${slot.display_name}" video updated and live on ${slot.page_path}.`
          : `"${slot.display_name}" video cleared — section is now hidden on ${slot.page_path}.`,
      });
    }

    setSavingKey(null);
  };

  const handleClearSlot = async (slot: YouTubeVideoSlotRow) => {
    const updated: YouTubeVideoSlotRow = { ...slot, youtube_url: '' };
    updateField(slot.slot_key, 'youtube_url', '');
    await handleSaveSlot(updated);
  };

  if (loading) {
    return (
      <div className="py-16 flex justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-gold" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0B1F33] border border-gold/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs space-y-1">
          <p className="font-extrabold text-navy dark:text-ivory uppercase tracking-wider flex items-center gap-2">
            <SocialIcon platform="youtube" className="w-4 h-4 text-red-500" />
            <span>Dynamic YouTube Video Sections</span>
          </p>
          <p className="text-neutral-600 dark:text-white/70">
            Har section mein apni latest YouTube Shorts / Video URL paste karein. Jis section ka URL khali hoga woh website par auto-hide rahega.
          </p>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl border text-xs font-semibold flex items-center justify-between ${
            feedback.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-300'
          }`}
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {feedback.text}
          </span>
          <button type="button" onClick={() => setFeedback(null)} aria-label="Dismiss">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5">
        {slots.map((slot) => {
          const parsed = extractYouTubeVideoId(slot.youtube_url);
          const isVisibleLive = Boolean(parsed && slot.is_active);
          const isSaving = savingKey === slot.slot_key;

          return (
            <div
              key={slot.slot_key}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-black/8 dark:border-white/10">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-base sm:text-lg font-extrabold text-navy dark:text-ivory font-manrope">
                    {slot.display_name}
                  </h3>
                  <Link
                    href={slot.page_path}
                    target="_blank"
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/5 dark:bg-white/10 text-[11px] font-mono text-neutral-600 dark:text-white/75 hover:text-gold"
                  >
                    <span>{slot.page_path}</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border ${
                    isVisibleLive
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
                      : 'bg-neutral-500/10 text-neutral-500 dark:text-white/50 border-black/10 dark:border-white/15'
                  }`}
                >
                  {isVisibleLive ? 'Live on Website' : 'Hidden (No Active URL)'}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                {/* Thumbnail Preview */}
                <div className="lg:col-span-3">
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-[#06121F] border border-white/10 flex items-center justify-center">
                    {parsed ? (
                      <Image
                        src={`https://i.ytimg.com/vi/${parsed.id}/hqdefault.jpg`}
                        alt={slot.display_name}
                        fill
                        unoptimized={true}
                        className="object-cover"
                      />
                    ) : (
                      <span className="text-[11px] text-white/45 font-mono uppercase px-3 text-center">
                        No Video URL Set
                      </span>
                    )}
                  </div>
                </div>

                {/* Fields */}
                <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-navy dark:text-ivory">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] uppercase font-bold mb-1">
                      YouTube Video / Shorts URL
                    </label>
                    <input
                      type="url"
                      value={slot.youtube_url ?? ''}
                      onChange={(e) => updateField(slot.slot_key, 'youtube_url', e.target.value)}
                      placeholder="https://youtube.com/shorts/... or https://www.youtube.com/watch?v=..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-xs sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-bold mb-1">
                      Custom Section Headline
                    </label>
                    <input
                      type="text"
                      value={slot.video_title ?? ''}
                      onChange={(e) => updateField(slot.slot_key, 'video_title', e.target.value)}
                      placeholder={`${slot.display_name} Official Video Briefing`}
                      className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-bold mb-1">
                      Short Description
                    </label>
                    <input
                      type="text"
                      value={slot.video_summary ?? ''}
                      onChange={(e) => updateField(slot.slot_key, 'video_summary', e.target.value)}
                      placeholder="Brief overview for visitors and Google Video SEO..."
                      className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-xs"
                    />
                  </div>

                  <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
                    <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={slot.is_active}
                        onChange={(e) => updateField(slot.slot_key, 'is_active', e.target.checked)}
                        className="rounded border-gold text-gold focus:ring-gold"
                      />
                      <span>Enable section when URL is provided</span>
                    </label>

                    <div className="flex items-center gap-2.5">
                      {slot.youtube_url && (
                        <button
                          type="button"
                          disabled={isSaving}
                          onClick={() => handleClearSlot(slot)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-600 dark:text-rose-300 hover:text-white text-xs font-bold transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove URL</span>
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={isSaving}
                        onClick={() => handleSaveSlot(slot)}
                        className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gold hover:bg-gold-400 text-navy-950 text-xs font-extrabold uppercase tracking-wider shadow transition-colors disabled:opacity-60"
                      >
                        {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                        <span>{isSaving ? 'Saving...' : 'Save Slot'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
