import { unstable_noStore as noStore } from 'next/cache';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';

export type StatusGroupKey =
  | 'etihad-town'
  | 'abs-developers'
  | 'urban-city'
  | 'pearl-one-courtyard';

export type StatusBadgeColor =
  | 'emerald'
  | 'gold'
  | 'amber'
  | 'sky'
  | 'rose'
  | 'slate';

export interface ProjectStatusRow {
  id: string;
  group_key: StatusGroupKey | string;
  item_key: string;
  display_name: string;
  status_label: string;
  badge_color: StatusBadgeColor | string;
  is_active: boolean;
  sort_order: number;
  updated_at: string;
}

export const STATUS_GROUP_META: Record<
  StatusGroupKey,
  { title: string; subtitle: string; pagePath: string }
> = {
  'etihad-town': {
    title: 'Etihad Town (Phases 1–5)',
    subtitle: 'Shown on /etihad-town and /projects/etihad-town-lahore',
    pagePath: '/etihad-town',
  },
  'abs-developers': {
    title: 'ABS Developers (All Projects)',
    subtitle: 'Shown on /abs-developers',
    pagePath: '/abs-developers',
  },
  'urban-city': {
    title: 'Urban City Lahore (All 4 Blocks)',
    subtitle: 'Shown on /urban-city-lahore and /projects/urban-city-lahore',
    pagePath: '/urban-city-lahore',
  },
  'pearl-one-courtyard': {
    title: 'Pearl One Courtyard (All 3 Towers)',
    subtitle: 'Shown on /projects/pearl-one-courtyard',
    pagePath: '/projects/pearl-one-courtyard',
  },
};

export const STATUS_COLOR_STYLES: Record<
  StatusBadgeColor,
  {
    label: string;
    pillClass: string;
    dotClass: string;
    swatchClass: string;
  }
> = {
  emerald: {
    label: 'Green (Delivered / Ready)',
    pillClass:
      'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40',
    dotClass: 'bg-emerald-400',
    swatchClass: 'bg-emerald-500',
  },
  gold: {
    label: 'Gold (Booking Open)',
    pillClass:
      'bg-[#C8A45D]/15 text-[#9A7832] dark:text-[#E2C27D] border-[#C8A45D]/50',
    dotClass: 'bg-[#C8A45D]',
    swatchClass: 'bg-[#C8A45D]',
  },
  amber: {
    label: 'Amber (Under Construction)',
    pillClass:
      'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40',
    dotClass: 'bg-amber-400',
    swatchClass: 'bg-amber-500',
  },
  sky: {
    label: 'Blue (Priority / Launch)',
    pillClass:
      'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/40',
    dotClass: 'bg-sky-400',
    swatchClass: 'bg-sky-500',
  },
  rose: {
    label: 'Red (Sold Out / Limited)',
    pillClass:
      'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/40',
    dotClass: 'bg-rose-400',
    swatchClass: 'bg-rose-500',
  },
  slate: {
    label: 'Grey (Upcoming / Hold)',
    pillClass:
      'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/35',
    dotClass: 'bg-slate-400',
    swatchClass: 'bg-slate-500',
  },
};

export const STATUS_PRESETS: { label: string; color: StatusBadgeColor }[] = [
  { label: 'Delivered • Possession Ready', color: 'emerald' },
  { label: 'Possession Open', color: 'emerald' },
  { label: 'Booking Open', color: 'gold' },
  { label: 'Priority Allocation Open', color: 'sky' },
  { label: 'Under Active Construction', color: 'amber' },
  { label: 'Active Development', color: 'amber' },
  { label: 'Limited Units Remaining', color: 'rose' },
  { label: 'Sold Out', color: 'rose' },
  { label: 'Pre-Launch / Upcoming', color: 'slate' },
];

export function resolveBadgeColor(color: string | null | undefined): StatusBadgeColor {
  if (color && color in STATUS_COLOR_STYLES) {
    return color as StatusBadgeColor;
  }
  return 'gold';
}

const DEFAULT_PROJECT_STATUSES: Record<
  StatusGroupKey,
  Omit<ProjectStatusRow, 'id' | 'updated_at'>[]
> = {
  'etihad-town': [
    {
      group_key: 'etihad-town',
      item_key: 'etihad-phase-1',
      display_name: 'Phase 1',
      status_label: 'Delivered • Possession Ready',
      badge_color: 'emerald',
      is_active: true,
      sort_order: 1,
    },
    {
      group_key: 'etihad-town',
      item_key: 'etihad-phase-2',
      display_name: 'Phase 2',
      status_label: 'Over 95% Developed • Possession Open',
      badge_color: 'emerald',
      is_active: true,
      sort_order: 2,
    },
    {
      group_key: 'etihad-town',
      item_key: 'etihad-phase-3',
      display_name: 'Phase 3',
      status_label: 'Active Development Ongoing',
      badge_color: 'amber',
      is_active: true,
      sort_order: 3,
    },
    {
      group_key: 'etihad-town',
      item_key: 'etihad-phase-4',
      display_name: 'Phase 4',
      status_label: 'Booking Open',
      badge_color: 'gold',
      is_active: true,
      sort_order: 4,
    },
    {
      group_key: 'etihad-town',
      item_key: 'etihad-phase-5',
      display_name: 'Phase 5',
      status_label: 'Priority Allocation Open',
      badge_color: 'sky',
      is_active: true,
      sort_order: 5,
    },
  ],
  'abs-developers': [
    {
      group_key: 'abs-developers',
      item_key: 'abs-burj-quaid',
      display_name: 'Burj Quaid',
      status_label: 'Booking Open',
      badge_color: 'gold',
      is_active: true,
      sort_order: 10,
    },
    {
      group_key: 'abs-developers',
      item_key: 'abs-pearl-one-courtyard',
      display_name: 'Pearl One Courtyard',
      status_label: 'Under Construction',
      badge_color: 'amber',
      is_active: true,
      sort_order: 11,
    },
    {
      group_key: 'abs-developers',
      item_key: 'abs-pearl-one-tower',
      display_name: 'Pearl One Tower',
      status_label: 'Delivered & Handed Over',
      badge_color: 'emerald',
      is_active: true,
      sort_order: 12,
    },
    {
      group_key: 'abs-developers',
      item_key: 'abs-pearl-one-premium',
      display_name: 'Pearl One Premium',
      status_label: 'Booking Open',
      badge_color: 'gold',
      is_active: true,
      sort_order: 13,
    },
    {
      group_key: 'abs-developers',
      item_key: 'abs-central',
      display_name: 'ABS Central',
      status_label: 'Active Booking',
      badge_color: 'gold',
      is_active: true,
      sort_order: 14,
    },
    {
      group_key: 'abs-developers',
      item_key: 'abs-mall-residency',
      display_name: 'ABS Mall & Residency',
      status_label: 'Under Development',
      badge_color: 'amber',
      is_active: true,
      sort_order: 15,
    },
    {
      group_key: 'abs-developers',
      item_key: 'abs-pearl-one-royal',
      display_name: 'Pearl One Royal',
      status_label: 'Pre-Launch Allocation',
      badge_color: 'sky',
      is_active: true,
      sort_order: 16,
    },
  ],
  'urban-city': [
    {
      group_key: 'urban-city',
      item_key: 'urban-city-venture',
      display_name: 'City Venture',
      status_label: 'Balloted • Booking Open',
      badge_color: 'emerald',
      is_active: true,
      sort_order: 20,
    },
    {
      group_key: 'urban-city',
      item_key: 'urban-city-oasis',
      display_name: 'City Oasis',
      status_label: 'Active Development',
      badge_color: 'amber',
      is_active: true,
      sort_order: 21,
    },
    {
      group_key: 'urban-city',
      item_key: 'urban-city-fest',
      display_name: 'City Fest',
      status_label: 'Booking Open',
      badge_color: 'gold',
      is_active: true,
      sort_order: 22,
    },
    {
      group_key: 'urban-city',
      item_key: 'urban-city-tech',
      display_name: 'City Tech',
      status_label: 'Upcoming Smart Hub',
      badge_color: 'sky',
      is_active: true,
      sort_order: 23,
    },
  ],
  'pearl-one-courtyard': [
    {
      group_key: 'pearl-one-courtyard',
      item_key: 'poc-tower-1',
      display_name: 'Tower 1 (G+25)',
      status_label: 'Fast-Track Structure Complete',
      badge_color: 'emerald',
      is_active: true,
      sort_order: 30,
    },
    {
      group_key: 'pearl-one-courtyard',
      item_key: 'poc-tower-2',
      display_name: 'Tower 2 (45 Storeys)',
      status_label: 'Under Active Construction',
      badge_color: 'amber',
      is_active: true,
      sort_order: 31,
    },
    {
      group_key: 'pearl-one-courtyard',
      item_key: 'poc-tower-3',
      display_name: 'Tower 3 (32 Storeys)',
      status_label: 'Booking Open',
      badge_color: 'gold',
      is_active: true,
      sort_order: 32,
    },
  ],
};

/**
 * Fetches live active statuses for a given project/society group from Supabase.
 * Falls back cleanly to curated defaults if Supabase is unavailable.
 */
export async function fetchProjectStatuses(
  groupKey: StatusGroupKey
): Promise<ProjectStatusRow[]> {
  noStore();

  const fallback = DEFAULT_PROJECT_STATUSES[groupKey].map((item) => ({
    ...item,
    id: item.item_key,
    updated_at: '',
  }));

  if (!isSupabaseConfigured()) {
    return fallback;
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('project_statuses')
      .select('*')
      .eq('group_key', groupKey)
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (error || !data || data.length === 0) {
      return fallback;
    }

    return data as ProjectStatusRow[];
  } catch {
    return fallback;
  }
}
