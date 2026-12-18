'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Session } from '@supabase/supabase-js';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import { applyMbsLogoWatermark } from '@/lib/watermark';
import { fetchPaginatedInventory, INVENTORY_PAGE_SIZE } from '@/lib/inventory-query';
import { PaginationBar } from '@/components/inventory/PaginationBar';
import { YouTubeSlotManager } from '@/components/inventory/YouTubeSlotManager';
import { ProjectStatusManager } from '@/components/inventory/ProjectStatusManager';
import { ConsultationLeadsManager } from '@/components/inventory/ConsultationLeadsManager';
import { SocialIcon } from '@/components/social/SocialLinks';
import {
  INVENTORY_SOCIETIES,
  INVENTORY_STATUSES,
  InventoryListing,
  InventoryStatus,
  LISTING_TYPES,
  ListingType,
  PROPERTY_CATEGORIES,
  PropertyCategory,
} from '@/types/inventory';

interface ListingFormState {
  title: string;
  slug: string;
  listing_type: ListingType;
  property_category: PropertyCategory;
  project_or_society: string;
  phase_or_sector: string;
  city: string;
  location_address: string;
  area_size: string;
  dimensions: string;
  price_pkr: string;
  price_display: string;
  payment_terms: string;
  possession_status: string;
  status: InventoryStatus;
  is_featured: boolean;
  highlights_text: string;
  description: string;
  cover_image: string;
  images: string[];
  video_url: string;
  contact_agent: string;
  whatsapp_number: string;
}

const INITIAL_FORM: ListingFormState = {
  title: '',
  slug: '',
  listing_type: 'For Sale',
  property_category: 'Residential Plot',
  project_or_society: 'Etihad Town',
  phase_or_sector: '',
  city: 'Lahore',
  location_address: '',
  area_size: '',
  dimensions: '',
  price_pkr: '',
  price_display: '',
  payment_terms: 'Cash / Transfer Ready',
  possession_status: 'Possession Ready',
  status: 'Available',
  is_featured: false,
  highlights_text: '',
  description: '',
  cover_image: '',
  images: [],
  video_url: '',
  contact_agent: 'Zulnurain Mustafa / MBS Desk',
  whatsapp_number: '923207000699',
};

function slugifyTitle(text: string): string {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base || 'mbs-property'}-${suffix}`;
}

/**
 * Password-protected Admin CRUD Dashboard for MBS Properties Inventory.
 * Uses Supabase Auth + RLS + Storage bucket (`inventory-images`).
 */
export function InventoryAdminConsole() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAuthorizedAdmin, setIsAuthorizedAdmin] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [listings, setListings] = useState<InventoryListing[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [adminPage, setAdminPage] = useState(1);
  const [loadingList, setLoadingList] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | InventoryStatus>('All');
  const [activeTab, setActiveTab] = useState<'inventory' | 'statuses' | 'videos' | 'leads'>('inventory');

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ListingFormState>(INITIAL_FORM);
  const [saving, setSaving] = useState(false);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);
  const [autoWatermark, setAutoWatermark] = useState(true);

  const SESSION_IDLE_MS = 30 * 60 * 1000;
  const WARNING_COUNTDOWN_SECONDS = 60;
  const [logoutWarningOpen, setLogoutWarningOpen] = useState(false);
  const [warningSecondsLeft, setWarningSecondsLeft] = useState(WARNING_COUNTDOWN_SECONDS);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loadAdminListings = useCallback(
    async (targetPage: number) => {
      setLoadingList(true);
      const res = await fetchPaginatedInventory({
        adminMode: true,
        page: targetPage,
        searchQuery: debouncedSearch,
        adminStatusFilter: statusFilter,
      });

      if (res.error) {
        setFeedback({ type: 'error', text: `Failed to fetch inventory: ${res.error}` });
      } else {
        setListings(res.items);
        setTotalCount(res.totalCount);
        setTotalPages(res.totalPages);
      }
      setLoadingList(false);
    },
    [debouncedSearch, statusFilter]
  );

  const verifyAdminAndLoad = useCallback(async (currentSession: Session | null) => {
    setSession(currentSession);
    if (!currentSession) {
      setIsAuthorizedAdmin(false);
      setListings([]);
      setTotalCount(0);
      setTotalPages(1);
      setAuthLoading(false);
      return;
    }

    const supabase = getSupabaseClient();
    const roleIsAdmin = currentSession.user.app_metadata?.role === 'admin';

    let allowlisted = roleIsAdmin;
    if (!allowlisted) {
      const { data: adminRow } = await supabase
        .from('inventory_admins')
        .select('user_id')
        .eq('user_id', currentSession.user.id)
        .maybeSingle();
      allowlisted = Boolean(adminRow);
    }

    setIsAuthorizedAdmin(allowlisted);
    setAuthLoading(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 280);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (isAuthorizedAdmin) {
      loadAdminListings(adminPage);
    }
  }, [isAuthorizedAdmin, adminPage, loadAdminListings]);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setAuthLoading(false);
      return;
    }

    const supabase = getSupabaseClient();
    supabase.auth.getSession().then(({ data }) => {
      verifyAdminAndLoad(data.session);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      verifyAdminAndLoad(nextSession);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [verifyAdminAndLoad]);

  // Lock background page scroll (including Lenis smooth scroll) whenever any modal is open
  useEffect(() => {
    if (!editorOpen && !logoutWarningOpen) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [editorOpen, logoutWarningOpen]);

  // Reset 30-minute idle timer on activity while signed in as admin
  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    if (!session || !isAuthorizedAdmin) return;

    idleTimerRef.current = setTimeout(() => {
      setWarningSecondsLeft(WARNING_COUNTDOWN_SECONDS);
      setLogoutWarningOpen(true);
    }, SESSION_IDLE_MS);
  }, [session, isAuthorizedAdmin, SESSION_IDLE_MS]);

  useEffect(() => {
    if (!session || !isAuthorizedAdmin || logoutWarningOpen) return;

    resetIdleTimer();
    const events: (keyof WindowEventMap)[] = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'];
    const handleActivity = () => resetIdleTimer();

    events.forEach((ev) => window.addEventListener(ev, handleActivity, { passive: true }));
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      events.forEach((ev) => window.removeEventListener(ev, handleActivity));
    };
  }, [session, isAuthorizedAdmin, logoutWarningOpen, resetIdleTimer]);

  // 1-minute countdown when timeout warning is shown
  useEffect(() => {
    if (!logoutWarningOpen) return;

    const interval = setInterval(() => {
      setWarningSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setLogoutWarningOpen(false);
          setEditorOpen(false);
          setAuthError('Session expired after 30 minutes of inactivity. Please sign in again.');
          getSupabaseClient().auth.signOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [logoutWarningOpen]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSigningIn(true);

    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) {
        setAuthError(error.message);
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to sign in');
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    await supabase.auth.signOut();
    setEditorOpen(false);
  };

  const openCreateModal = () => {
    setEditingId(null);
    setForm(INITIAL_FORM);
    setEditorOpen(true);
  };

  const openEditModal = (item: InventoryListing) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      slug: item.slug,
      listing_type: item.listing_type,
      property_category: item.property_category,
      project_or_society: item.project_or_society,
      phase_or_sector: item.phase_or_sector ?? '',
      city: item.city,
      location_address: item.location_address ?? '',
      area_size: item.area_size,
      dimensions: item.dimensions ?? '',
      price_pkr: item.price_pkr ? String(item.price_pkr) : '',
      price_display: item.price_display,
      payment_terms: item.payment_terms,
      possession_status: item.possession_status,
      status: item.status,
      is_featured: item.is_featured,
      highlights_text: (item.highlights ?? []).join(', '),
      description: item.description ?? '',
      cover_image: item.cover_image ?? '',
      images: item.images ?? [],
      video_url: item.video_url ?? '',
      contact_agent: item.contact_agent,
      whatsapp_number: item.whatsapp_number,
    });
    setEditorOpen(true);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingPhotos(true);
    setFeedback(null);
    const supabase = getSupabaseClient();
    const uploadedUrls: string[] = [];

    for (const file of Array.from(files)) {
      let uploadBody: File | Blob = file;
      let ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      let contentType = file.type || 'image/jpeg';

      if (autoWatermark) {
        try {
          const watermarked = await applyMbsLogoWatermark(file);
          uploadBody = watermarked.blob;
          ext = watermarked.ext;
          contentType = watermarked.mime;
        } catch {
          // Fallback to original file if canvas watermarking fails on an unsupported format
        }
      }

      const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const path = `listings/${safeName}`;

      const { error } = await supabase.storage.from('inventory-images').upload(path, uploadBody, {
        cacheControl: '3600',
        contentType,
        upsert: false,
      });

      if (error) {
        setFeedback({ type: 'error', text: `Upload failed (${file.name}): ${error.message}` });
      } else {
        const { data: urlData } = supabase.storage.from('inventory-images').getPublicUrl(path);
        uploadedUrls.push(urlData.publicUrl);
      }
    }

    if (uploadedUrls.length > 0) {
      setForm((prev) => {
        const merged = [...prev.images, ...uploadedUrls];
        return {
          ...prev,
          images: merged,
          cover_image: prev.cover_image || merged[0],
        };
      });
      setFeedback({ type: 'success', text: `${uploadedUrls.length} image(s) uploaded.` });
    }

    setUploadingPhotos(false);
    e.target.value = '';
  };

  const removeImage = (url: string) => {
    setForm((prev) => {
      const remaining = prev.images.filter((u) => u !== url);
      return {
        ...prev,
        images: remaining,
        cover_image: prev.cover_image === url ? remaining[0] || '' : prev.cover_image,
      };
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    const supabase = getSupabaseClient();
    const cleanHighlights = form.highlights_text
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const numericPrice = form.price_pkr.trim() ? Number(form.price_pkr.replace(/[^0-9]/g, '')) : null;
    const finalSlug = editingId ? form.slug.trim() || slugifyTitle(form.title) : form.slug.trim() || slugifyTitle(form.title);

    const payload = {
      title: form.title.trim(),
      slug: finalSlug,
      listing_type: form.listing_type,
      property_category: form.property_category,
      project_or_society: form.project_or_society.trim(),
      phase_or_sector: form.phase_or_sector.trim() || null,
      city: form.city.trim() || 'Lahore',
      location_address: form.location_address.trim() || null,
      area_size: form.area_size.trim(),
      dimensions: form.dimensions.trim() || null,
      price_pkr: numericPrice && !Number.isNaN(numericPrice) ? numericPrice : null,
      price_display: form.price_display.trim(),
      payment_terms: form.payment_terms.trim() || 'Cash / Transfer Ready',
      possession_status: form.possession_status.trim() || 'Possession Ready',
      status: form.status,
      is_featured: form.is_featured,
      highlights: cleanHighlights,
      description: form.description.trim() || null,
      cover_image: form.cover_image.trim() || form.images[0] || null,
      images: form.images,
      video_url: form.video_url.trim() || null,
      contact_agent: form.contact_agent.trim() || 'MBS Advisory Desk',
      whatsapp_number: form.whatsapp_number.trim() || '923207000699',
    };

    if (editingId) {
      const { data, error } = await supabase
        .from('inventory_listings')
        .update(payload)
        .eq('id', editingId)
        .select()
        .single();

      if (error) {
        setFeedback({ type: 'error', text: `Update failed: ${error.message}` });
      } else if (data) {
        setListings((prev) => prev.map((row) => (row.id === editingId ? (data as InventoryListing) : row)));
        setFeedback({ type: 'success', text: 'Property updated successfully.' });
        setEditorOpen(false);
      }
    } else {
      const { data, error } = await supabase
        .from('inventory_listings')
        .insert(payload)
        .select()
        .single();

      if (error) {
        setFeedback({ type: 'error', text: `Create failed: ${error.message}` });
      } else if (data) {
        setFeedback({ type: 'success', text: 'New property added to live Inventory.' });
        setEditorOpen(false);
        setAdminPage(1);
        await loadAdminListings(1);
      }
    }

    setSaving(false);
  };

  const quickStatusChange = async (id: string, nextStatus: InventoryStatus) => {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('inventory_listings')
      .update({ status: nextStatus })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      setFeedback({ type: 'error', text: `Status update failed: ${error.message}` });
    } else if (data) {
      setListings((prev) => prev.map((row) => (row.id === id ? (data as InventoryListing) : row)));
      setFeedback({ type: 'success', text: `Status changed to ${nextStatus}.` });
    }
  };

  const handleDelete = async (item: InventoryListing) => {
    if (!window.confirm(`Delete "${item.title}" permanently from Inventory?`)) return;

    const supabase = getSupabaseClient();
    const { error } = await supabase.from('inventory_listings').delete().eq('id', item.id);
    if (error) {
      setFeedback({ type: 'error', text: `Delete failed: ${error.message}` });
    } else {
      setFeedback({ type: 'success', text: 'Property deleted.' });
      const nextPage = listings.length === 1 && adminPage > 1 ? adminPage - 1 : adminPage;
      setAdminPage(nextPage);
      await loadAdminListings(nextPage);
    }
  };

  if (!isSupabaseConfigured()) {
    return (
      <div className="max-w-lg mx-auto p-8 rounded-2xl bg-white dark:bg-[#0B1F33] border border-gold/40 text-center space-y-3">
        <ShieldAlert className="w-8 h-8 text-gold mx-auto" />
        <h2 className="text-lg font-extrabold text-navy dark:text-ivory">Supabase Configuration Missing</h2>
        <p className="text-xs text-neutral-600 dark:text-white/70">
          Set <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in your environment.
        </p>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center gap-3 text-navy dark:text-ivory">
        <Loader2 className="w-7 h-7 animate-spin text-gold" />
        <span className="text-xs uppercase tracking-widest font-semibold">Verifying Admin Session...</span>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="max-w-md mx-auto p-7 sm:p-9 rounded-2xl bg-white dark:bg-[#0B1F33] border border-gold/40 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-11 h-11 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center text-gold mx-auto">
            <Lock className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-extrabold text-navy dark:text-ivory font-manrope">
            MBS Inventory Admin Login
          </h2>
          <p className="text-xs text-neutral-600 dark:text-white/65">
            Authorized MBS Properties management console for adding, editing, and marking listings Sold.
          </p>
        </div>

        <form onSubmit={handleSignIn} className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-wider font-bold text-neutral-600 dark:text-white/70 mb-1.5">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="info@mbsproperties.co"
              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm text-navy dark:text-ivory focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-wider font-bold text-neutral-600 dark:text-white/70 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm text-navy dark:text-ivory focus:outline-none focus:border-gold"
            />
          </div>

          {authError && (
            <p className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-600 dark:text-rose-400">
              {authError}
            </p>
          )}

          <button
            type="submit"
            disabled={signingIn}
            className="w-full py-3 rounded-xl bg-gold hover:bg-gold-400 text-navy-950 text-xs font-extrabold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {signingIn && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{signingIn ? 'Signing In...' : 'Sign In to Inventory Desk'}</span>
          </button>
        </form>
      </div>
    );
  }

  if (!isAuthorizedAdmin) {
    return (
      <div className="max-w-lg mx-auto p-8 rounded-2xl bg-white dark:bg-[#0B1F33] border border-rose-500/40 text-center space-y-4">
        <ShieldAlert className="w-9 h-9 text-rose-500 mx-auto" />
        <h2 className="text-xl font-extrabold text-navy dark:text-ivory">Admin Authorization Required</h2>
        <p className="text-xs text-neutral-600 dark:text-white/70 leading-relaxed">
          Signed in as <strong>{session.user.email}</strong>, but this account is not yet listed in <code>inventory_admins</code>. Ask your administrator to authorize this account.
        </p>
        <button
          type="button"
          onClick={handleSignOut}
          className="px-5 py-2.5 rounded-xl bg-navy text-white text-xs font-bold uppercase tracking-wider"
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Top Action Bar */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#0B1F33] text-white border border-gold/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-bold text-gold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Authenticated Admin: {session.user.email}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-manrope mt-1">Inventory CRUD Console</h2>
          <p className="inline-flex items-center gap-1.5 text-[11px] text-white/60 mt-1">
            <Clock className="w-3 h-3 text-gold" />
            <span>Auto-logout after 30m inactivity (with 1m warning)</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/inventory"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold border border-white/15"
          >
            <ExternalLink className="w-3.5 h-3.5 text-gold" />
            <span>View Live Page</span>
          </Link>
          {activeTab === 'inventory' && (
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gold hover:bg-gold-400 text-navy-950 text-xs font-extrabold uppercase tracking-wider shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Add Property</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 text-xs font-bold border border-rose-400/30"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Admin Tab Switcher: Property Inventory vs YouTube Video Sections */}
      <div className="flex flex-wrap items-center gap-3 border-b border-black/10 dark:border-white/10 pb-4">
        <button
          type="button"
          onClick={() => setActiveTab('inventory')}
          className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all ${
            activeTab === 'inventory'
              ? 'bg-[#0B1F33] text-gold border border-gold/50 shadow'
              : 'bg-white dark:bg-[#0B1F33]/60 text-neutral-600 dark:text-white/70 border border-black/10 dark:border-white/10'
          }`}
        >
          Property Inventory ({totalCount})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('statuses')}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all ${
            activeTab === 'statuses'
              ? 'bg-[#0B1F33] text-gold border border-gold/50 shadow'
              : 'bg-white dark:bg-[#0B1F33]/60 text-neutral-600 dark:text-white/70 border border-black/10 dark:border-white/10'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Live Statuses</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('videos')}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all ${
            activeTab === 'videos'
              ? 'bg-[#0B1F33] text-gold border border-gold/50 shadow'
              : 'bg-white dark:bg-[#0B1F33]/60 text-neutral-600 dark:text-white/70 border border-black/10 dark:border-white/10'
          }`}
        >
          <SocialIcon platform="youtube" className="w-4 h-4 text-red-500" />
          <span>YouTube Video Sections (7)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('leads')}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all ${
            activeTab === 'leads'
              ? 'bg-[#0B1F33] text-gold border border-gold/50 shadow'
              : 'bg-white dark:bg-[#0B1F33]/60 text-neutral-600 dark:text-white/70 border border-black/10 dark:border-white/10'
          }`}
        >
          <span>Client Leads</span>
        </button>
      </div>

      {activeTab === 'statuses' ? (
        <ProjectStatusManager />
      ) : activeTab === 'videos' ? (
        <YouTubeSlotManager />
      ) : activeTab === 'leads' ? (
        <ConsultationLeadsManager />
      ) : (
        <>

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
          <button type="button" onClick={() => setFeedback(null)} aria-label="Dismiss">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Search & Status Filters */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setAdminPage(1);
            }}
            placeholder="Filter your listings..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 text-xs text-navy dark:text-ivory focus:outline-none focus:border-gold"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {(['All', ...INVENTORY_STATUSES] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => {
                setStatusFilter(status);
                setAdminPage(1);
              }}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                statusFilter === status
                  ? 'bg-gold text-navy-950'
                  : 'bg-white dark:bg-[#0B1F33] text-neutral-600 dark:text-white/70 border border-black/10 dark:border-white/10'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Listings Table / Cards */}
      {loadingList ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-gold" />
        </div>
      ) : listings.length === 0 ? (
        <div className="p-10 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 text-center space-y-3">
          <p className="text-sm font-bold text-navy dark:text-ivory">No properties in this view yet.</p>
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gold text-navy-950 text-xs font-extrabold uppercase tracking-wider"
          >
            <Plus className="w-4 h-4" />
            <span>Add Your First Listing</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {listings.map((item) => (
            <div
              key={item.id}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs"
            >
              <div className="flex items-start gap-4">
                <div className="relative w-20 h-16 rounded-xl overflow-hidden bg-[#06121F] shrink-0 border border-white/10">
                  {item.cover_image ? (
                    <Image
                      src={item.cover_image}
                      alt={item.title}
                      fill
                      unoptimized={true}
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] font-bold text-gold">
                      NO PHOTO
                    </div>
                  )}
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gold">
                    <span>{item.project_or_society}</span>
                    <span>•</span>
                    <span>{item.area_size}</span>
                    <span>•</span>
                    <span>{item.price_display}</span>
                    {item.is_featured && (
                      <span className="px-2 py-0.5 rounded bg-gold text-navy-950">Featured</span>
                    )}
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-navy dark:text-ivory">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-neutral-500 dark:text-white/55">
                    {item.listing_type} • {item.property_category} • {item.payment_terms}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <select
                  aria-label={`Change status for ${item.title}`}
                  value={item.status}
                  onChange={(e) => quickStatusChange(item.id, e.target.value as InventoryStatus)}
                  className="px-3 py-2 rounded-lg bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-xs font-bold text-navy dark:text-ivory"
                >
                  {INVENTORY_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => openEditModal(item)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-gold hover:text-navy-950 text-xs font-bold transition-colors"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-600 dark:text-rose-300 hover:text-white text-xs font-bold transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
          </div>
          <PaginationBar
            page={adminPage}
            pageSize={INVENTORY_PAGE_SIZE}
            totalCount={totalCount}
            totalPages={totalPages}
            loading={loadingList}
            onPageChange={(nextPage) => setAdminPage(nextPage)}
          />
        </div>
      )}
        </>
      )}

      {/* Add / Edit Property Modal */}
      {editorOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-hidden"
        >
          <div
            data-lenis-prevent
            className="w-full max-w-3xl rounded-2xl bg-white dark:bg-[#0B1F33] border border-gold/40 shadow-2xl overflow-hidden my-auto max-h-[92vh] overflow-y-auto overscroll-contain"
          >
            <div className="px-6 py-4 bg-[#071526] text-white border-b border-white/10 flex items-center justify-between sticky top-0 z-10">
              <h3 className="text-base sm:text-lg font-extrabold font-manrope">
                {editingId ? 'Edit Inventory Listing' : 'Add New Property to Inventory'}
              </h3>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close editor"
                className="w-8 h-8 rounded-full bg-white/10 hover:text-gold flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5 text-navy dark:text-ivory">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] uppercase font-bold mb-1">Property Title *</label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. 10 Marla Residential Plot — Etihad Town Phase 2 Corner"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold mb-1">Project / Society *</label>
                  <select
                    value={form.project_or_society}
                    onChange={(e) => setForm({ ...form, project_or_society: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  >
                    {INVENTORY_SOCIETIES.map((soc) => (
                      <option key={soc} value={soc}>
                        {soc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold mb-1">Phase / Block / Tower</label>
                  <input
                    type="text"
                    value={form.phase_or_sector}
                    onChange={(e) => setForm({ ...form, phase_or_sector: e.target.value })}
                    placeholder="e.g. Phase 5 Priority, City Venture, Tipu Sultan"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold mb-1">Listing Type *</label>
                  <select
                    value={form.listing_type}
                    onChange={(e) => setForm({ ...form, listing_type: e.target.value as ListingType })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  >
                    {LISTING_TYPES.map((lt) => (
                      <option key={lt} value={lt}>
                        {lt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold mb-1">Category *</label>
                  <select
                    value={form.property_category}
                    onChange={(e) => setForm({ ...form, property_category: e.target.value as PropertyCategory })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  >
                    {PROPERTY_CATEGORIES.map((pc) => (
                      <option key={pc} value={pc}>
                        {pc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold mb-1">Area Size *</label>
                  <input
                    type="text"
                    required
                    value={form.area_size}
                    onChange={(e) => setForm({ ...form, area_size: e.target.value })}
                    placeholder="e.g. 5 Marla, 10 Marla, 1183 Sq.Ft"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold mb-1">Price Display *</label>
                  <input
                    type="text"
                    required
                    value={form.price_display}
                    onChange={(e) => setForm({ ...form, price_display: e.target.value })}
                    placeholder="e.g. PKR 1.85 Crore or Call for Rate"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold mb-1">Numeric Price PKR (for sorting)</label>
                  <input
                    type="text"
                    value={form.price_pkr}
                    onChange={(e) => setForm({ ...form, price_pkr: e.target.value })}
                    placeholder="e.g. 18500000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold mb-1">Payment Terms</label>
                  <input
                    type="text"
                    value={form.payment_terms}
                    onChange={(e) => setForm({ ...form, payment_terms: e.target.value })}
                    placeholder="e.g. Cash / Transfer Ready or 3.5-Year Plan"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold mb-1">Possession Status</label>
                  <input
                    type="text"
                    value={form.possession_status}
                    onChange={(e) => setForm({ ...form, possession_status: e.target.value })}
                    placeholder="e.g. Possession Ready"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold mb-1">Location / Boulevard Address</label>
                  <input
                    type="text"
                    value={form.location_address}
                    onChange={(e) => setForm({ ...form, location_address: e.target.value })}
                    placeholder="e.g. Main Raiwind Road, Near Ring Road SL-3"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold mb-1">Visibility Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value as InventoryStatus })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  >
                    {INVENTORY_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2 pt-5">
                  <input
                    id="featured-toggle"
                    type="checkbox"
                    checked={form.is_featured}
                    onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                    className="rounded border-gold text-gold focus:ring-gold"
                  />
                  <label htmlFor="featured-toggle" className="text-xs font-bold cursor-pointer">
                    Mark as Featured Listing
                  </label>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] uppercase font-bold mb-1">
                    Highlights (comma separated)
                  </label>
                  <input
                    type="text"
                    value={form.highlights_text}
                    onChange={(e) => setForm({ ...form, highlights_text: e.target.value })}
                    placeholder="e.g. Corner Plot, Park Facing, 150-Ft Road, LDA Approved"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] uppercase font-bold mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Full property overview, surroundings, transfer terms..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] uppercase font-bold mb-1">YouTube Video Link (Optional)</label>
                  <input
                    type="url"
                    value={form.video_url}
                    onChange={(e) => setForm({ ...form, video_url: e.target.value })}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-sm"
                  />
                </div>

                {/* Photo Uploader */}
                <div className="sm:col-span-2 p-4 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-dashed border-gold/50 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold flex items-center gap-1.5">
                        <ImagePlus className="w-4 h-4 text-gold" />
                        Property Photos (Upload to Supabase Storage)
                      </span>
                      <label className="mt-1 inline-flex items-center gap-2 text-[11px] font-semibold text-neutral-600 dark:text-white/75 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={autoWatermark}
                          onChange={(e) => setAutoWatermark(e.target.checked)}
                          className="rounded border-gold text-gold focus:ring-gold"
                        />
                        <span>Auto-apply MBS Properties Logo Watermark on every photo</span>
                      </label>
                    </div>
                    <label className="px-3.5 py-1.5 rounded-lg bg-gold text-navy-950 text-xs font-extrabold uppercase tracking-wider cursor-pointer hover:bg-gold-400">
                      {uploadingPhotos ? 'Watermarking & Uploading...' : '+ Upload Images'}
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        disabled={uploadingPhotos}
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {form.images.length > 0 && (
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                      {form.images.map((url) => {
                        const isCover = form.cover_image === url;
                        return (
                          <div key={url} className="relative group aspect-square rounded-lg overflow-hidden border border-white/10">
                            <Image src={url} alt="" fill unoptimized={true} className="object-cover" />
                            <button
                              type="button"
                              onClick={() => removeImage(url)}
                              className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/80 text-white text-[10px] flex items-center justify-center"
                              title="Remove photo"
                            >
                              ×
                            </button>
                            <button
                              type="button"
                              onClick={() => setForm({ ...form, cover_image: url })}
                              className={`absolute bottom-1 left-1 right-1 py-0.5 rounded text-[9px] font-bold uppercase ${
                                isCover ? 'bg-gold text-navy-950' : 'bg-black/70 text-white'
                              }`}
                            >
                              {isCover ? 'Cover' : 'Set Cover'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-black/10 dark:border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-black/5 dark:bg-white/10 text-xs font-bold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploadingPhotos}
                  className="px-6 py-2.5 rounded-xl bg-gold hover:bg-gold-400 text-navy-950 text-xs font-extrabold uppercase tracking-wider flex items-center gap-2 disabled:opacity-60"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{saving ? 'Saving...' : editingId ? 'Update Listing' : 'Publish Listing'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 30-Minute Session Timeout Warning Modal (1-Minute Countdown) */}
      {logoutWarningOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overscroll-contain"
        >
          <div className="w-full max-w-md rounded-2xl bg-[#0B1F33] text-white border border-gold/50 shadow-2xl p-6 sm:p-8 space-y-5 text-center">
            <div className="w-12 h-12 rounded-full bg-gold/20 border border-gold/50 flex items-center justify-center text-gold mx-auto">
              <Clock className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-gold block">
                Session Security Check
              </span>
              <h3 className="text-xl font-extrabold font-manrope">
                Logging Out in {warningSecondsLeft}s
              </h3>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                30 minutes have passed without activity. Would you like to stay signed in or log out now? If there is no response within 1 minute, your session will close automatically.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setLogoutWarningOpen(false);
                  resetIdleTimer();
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-gold hover:bg-gold-400 text-navy-950 text-xs font-extrabold uppercase tracking-wider shadow"
              >
                Stay Logged In
              </button>
              <button
                type="button"
                onClick={() => {
                  setLogoutWarningOpen(false);
                  handleSignOut();
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 text-rose-200 text-xs font-bold uppercase tracking-wider border border-rose-400/35"
              >
                Logout Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
