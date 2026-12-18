'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  Radio,
  Save,
} from 'lucide-react';
import { getSupabaseClient } from '@/lib/supabase';
import {
  ProjectStatusRow,
  resolveBadgeColor,
  STATUS_COLOR_STYLES,
  STATUS_GROUP_META,
  STATUS_PRESETS,
  StatusBadgeColor,
  StatusGroupKey,
} from '@/lib/project-statuses';

const GROUP_ORDER: StatusGroupKey[] = [
  'etihad-town',
  'abs-developers',
  'urban-city',
  'pearl-one-courtyard',
];

const COLOR_KEYS: StatusBadgeColor[] = [
  'emerald',
  'gold',
  'amber',
  'sky',
  'rose',
  'slate',
];

/**
 * Admin CRUD editor for `project_statuses`.
 * Allows quick preset tagging, custom status labels, and tag color selection across all 4 hubs.
 */
export function ProjectStatusManager() {
  const [rows, setRows] = useState<ProjectStatusRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [savingGroup, setSavingGroup] = useState<StatusGroupKey | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const loadStatuses = useCallback(async () => {
    setLoading(true);
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('project_statuses')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) {
      setFeedback({
        type: 'error',
        text: `Failed to load project statuses: ${error.message}`,
      });
    } else {
      setRows((data ?? []) as ProjectStatusRow[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadStatuses();
  }, [loadStatuses]);

  const updateRowField = <K extends keyof ProjectStatusRow>(
    itemKey: string,
    field: K,
    value: ProjectStatusRow[K]
  ) => {
    setRows((prev) =>
      prev.map((row) =>
        row.item_key === itemKey ? { ...row, [field]: value } : row
      )
    );
  };

  const applyPreset = (
    itemKey: string,
    presetLabel: string,
    presetColor: StatusBadgeColor
  ) => {
    setRows((prev) =>
      prev.map((row) =>
        row.item_key === itemKey
          ? { ...row, status_label: presetLabel, badge_color: presetColor }
          : row
      )
    );
  };

  const handleSaveRow = async (row: ProjectStatusRow) => {
    const cleanStatus = row.status_label.trim();
    if (!cleanStatus) {
      setFeedback({
        type: 'error',
        text: `Status label cannot be empty for "${row.display_name}".`,
      });
      return;
    }

    setSavingKey(row.item_key);
    setFeedback(null);

    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('project_statuses')
      .update({
        display_name: row.display_name.trim() || row.display_name,
        status_label: cleanStatus,
        badge_color: resolveBadgeColor(row.badge_color),
        is_active: row.is_active,
      })
      .eq('item_key', row.item_key)
      .select()
      .single();

    if (error) {
      setFeedback({ type: 'error', text: `Save failed: ${error.message}` });
    } else if (data) {
      setRows((prev) =>
        prev.map((item) =>
          item.item_key === row.item_key ? (data as ProjectStatusRow) : item
        )
      );
      setFeedback({
        type: 'success',
        text: `"${row.display_name}" status updated to "${cleanStatus}".`,
      });
    }

    setSavingKey(null);
  };

  const handleSaveGroup = async (groupKey: StatusGroupKey) => {
    const groupRows = rows.filter((r) => r.group_key === groupKey);
    if (groupRows.some((r) => !r.status_label.trim())) {
      setFeedback({
        type: 'error',
        text: `Every item in ${STATUS_GROUP_META[groupKey].title} must have a status label.`,
      });
      return;
    }

    setSavingGroup(groupKey);
    setFeedback(null);

    const supabase = getSupabaseClient();
    const updates = groupRows.map((row) =>
      supabase
        .from('project_statuses')
        .update({
          display_name: row.display_name.trim() || row.display_name,
          status_label: row.status_label.trim(),
          badge_color: resolveBadgeColor(row.badge_color),
          is_active: row.is_active,
        })
        .eq('item_key', row.item_key)
        .select()
        .single()
    );

    const results = await Promise.all(updates);
    const failed = results.find((res) => res.error);

    if (failed?.error) {
      setFeedback({
        type: 'error',
        text: `Group save failed: ${failed.error.message}`,
      });
    } else {
      const updatedMap = new Map<string, ProjectStatusRow>();
      results.forEach((res) => {
        if (res.data) {
          const item = res.data as ProjectStatusRow;
          updatedMap.set(item.item_key, item);
        }
      });
      setRows((prev) =>
        prev.map((item) => updatedMap.get(item.item_key) || item)
      );
      setFeedback({
        type: 'success',
        text: `All statuses in "${STATUS_GROUP_META[groupKey].title}" saved live!`,
      });
    }

    setSavingGroup(null);
  };

  const grouped = useMemo(() => {
    return GROUP_ORDER.map((groupKey) => ({
      groupKey,
      meta: STATUS_GROUP_META[groupKey],
      items: rows.filter((r) => r.group_key === groupKey),
    }));
  }, [rows]);

  if (loading) {
    return (
      <div className="py-16 flex justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-gold" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Intro Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0B1F33] border border-gold/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs space-y-1">
          <p className="font-extrabold text-navy dark:text-ivory uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-500" />
            <span>Dynamic Project, Phase &amp; Tower Status Manager</span>
          </p>
          <p className="text-neutral-600 dark:text-white/70">
            Kisi bhi phase, ABS project, Urban City block, ya Pearl One Courtyard tower ka status preset select karein ya apna custom text likh kar tag color choose karein. Save karte hi live website update ho jayegi.
          </p>
        </div>
      </div>

      {/* Feedback Banner */}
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
        </div>
      )}

      {/* Groups */}
      <div className="space-y-8">
        {grouped.map(({ groupKey, meta, items }) => (
          <div
            key={groupKey}
            className="rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 shadow-sm overflow-hidden"
          >
            {/* Group Header */}
            <div className="px-5 py-4 bg-neutral-50 dark:bg-[#071422] border-b border-black/8 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-navy dark:text-white">
                  {meta.title}
                </h3>
                <p className="text-[11px] text-neutral-500 dark:text-white/60">
                  {meta.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <Link
                  href={meta.pagePath}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-black/10 dark:border-white/15 text-[11px] font-bold text-navy dark:text-white/80 hover:border-gold transition-colors"
                >
                  <span>View Page</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
                <button
                  type="button"
                  onClick={() => handleSaveGroup(groupKey)}
                  disabled={savingGroup === groupKey}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gold hover:bg-gold/90 text-navy-950 text-[11px] font-extrabold uppercase tracking-wider transition-all disabled:opacity-60"
                >
                  {savingGroup === groupKey ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Save className="w-3.5 h-3.5" />
                  )}
                  <span>Save Group</span>
                </button>
              </div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-black/6 dark:divide-white/8">
              {items.map((row) => {
                const colorKey = resolveBadgeColor(row.badge_color);
                const colorStyle = STATUS_COLOR_STYLES[colorKey];

                return (
                  <div
                    key={row.item_key}
                    className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    {/* Left: Name + Live Pill Preview */}
                    <div className="lg:w-64 shrink-0 space-y-2">
                      <input
                        type="text"
                        value={row.display_name}
                        onChange={(e) =>
                          updateRowField(
                            row.item_key,
                            'display_name',
                            e.target.value
                          )
                        }
                        className="w-full px-3 py-1.5 rounded-lg bg-neutral-50 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm font-bold text-navy dark:text-white focus:outline-none focus:border-gold"
                      />
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${colorStyle.pillClass}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${colorStyle.dotClass}`}
                          />
                          <span>{row.status_label || 'Empty'}</span>
                        </span>
                      </div>
                    </div>

                    {/* Middle: Custom Status Label + Quick Preset + Color Picker */}
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                      <div className="sm:col-span-5">
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-neutral-500 dark:text-white/50 mb-1">
                          Status Text
                        </label>
                        <input
                          type="text"
                          value={row.status_label}
                          onChange={(e) =>
                            updateRowField(
                              row.item_key,
                              'status_label',
                              e.target.value
                            )
                          }
                          placeholder="e.g. Possession Ready, Booking Open..."
                          className="w-full px-3 py-2 rounded-lg bg-neutral-50 dark:bg-[#071422] border border-black/10 dark:border-white/15 text-xs font-medium text-navy dark:text-white focus:outline-none focus:border-gold"
                        />
                      </div>

                      <div className="sm:col-span-4">
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-neutral-500 dark:text-white/50 mb-1">
                          Quick Tag Preset
                        </label>
                        <select
                          value=""
                          onChange={(e) => {
                            const selected = STATUS_PRESETS.find(
                              (p) => p.label === e.target.value
                            );
                            if (selected) {
                              applyPreset(
                                row.item_key,
                                selected.label,
                                selected.color
                              );
                            }
                          }}
                          className="w-full px-3 py-2 rounded-lg bg-neutral-50 dark:bg-[#071422] border border-black/10 dark:border-white/15 text-xs font-medium text-navy dark:text-white focus:outline-none focus:border-gold"
                        >
                          <option value="">Choose preset tag...</option>
                          {STATUS_PRESETS.map((preset) => (
                            <option key={preset.label} value={preset.label}>
                              {preset.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-3">
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-neutral-500 dark:text-white/50 mb-1">
                          Tag Color
                        </label>
                        <div className="flex items-center gap-1.5">
                          {COLOR_KEYS.map((c) => {
                            const active = colorKey === c;
                            return (
                              <button
                                key={c}
                                type="button"
                                onClick={() =>
                                  updateRowField(row.item_key, 'badge_color', c)
                                }
                                title={STATUS_COLOR_STYLES[c].label}
                                className={`w-6 h-6 rounded-full ${STATUS_COLOR_STYLES[c].swatchClass} transition-transform ${
                                  active
                                    ? 'ring-2 ring-offset-2 ring-gold dark:ring-offset-[#0B1F33] scale-110'
                                    : 'opacity-55 hover:opacity-100'
                                }`}
                              />
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Right: Visible Toggle + Save */}
                    <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0">
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 dark:text-white/75 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={row.is_active}
                          onChange={(e) =>
                            updateRowField(
                              row.item_key,
                              'is_active',
                              e.target.checked
                            )
                          }
                          className="rounded accent-gold w-4 h-4"
                        />
                        <span>Show</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => handleSaveRow(row)}
                        disabled={savingKey === row.item_key}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B1F33] dark:bg-white/10 hover:bg-gold hover:text-navy-950 text-white text-xs font-bold transition-colors border border-white/10 disabled:opacity-50"
                      >
                        {savingKey === row.item_key ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Save className="w-3.5 h-3.5" />
                        )}
                        <span>Save</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
