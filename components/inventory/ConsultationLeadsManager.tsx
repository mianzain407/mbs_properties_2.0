import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { getSupabaseClient } from '@/lib/supabase';
import { contactDetails } from '@/data/navigation';

type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Closed';

interface ConsultationLeadRow {
  id: string;
  reference_id: string;
  full_name: string;
  email: string;
  phone: string;
  country: string;
  investor_type: string;
  investment_interest: string;
  capital_bracket: string | null;
  message: string | null;
  status: LeadStatus;
  created_at: string;
}

const LEAD_STATUSES: LeadStatus[] = ['New', 'Contacted', 'Qualified', 'Closed'];

/**
 * Admin dashboard view for private client consultation inquiries stored in Supabase.
 */
export function ConsultationLeadsManager() {
  const [leads, setLeads] = useState<ConsultationLeadRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<'All' | LeadStatus>('All');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadLeads = useCallback(async () => {
    setLoading(true);
    const supabase = getSupabaseClient();
    let query = supabase
      .from('consultation_leads')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (statusFilter !== 'All') {
      query = query.eq('status', statusFilter);
    }

    const { data, error } = await query;
    if (error) {
      setFeedback({ type: 'error', text: `Failed to fetch leads: ${error.message}` });
    } else {
      setLeads((data ?? []) as ConsultationLeadRow[]);
    }
    setLoading(false);
  }, [statusFilter]);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const handleStatusUpdate = async (id: string, nextStatus: LeadStatus) => {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('consultation_leads')
      .update({ status: nextStatus })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      setFeedback({ type: 'error', text: `Status update failed: ${error.message}` });
    } else if (data) {
      setLeads((prev) => prev.map((row) => (row.id === id ? (data as ConsultationLeadRow) : row)));
      setFeedback({ type: 'success', text: `Lead marked as ${nextStatus}.` });
    }
  };

  const handleDeleteLead = async (lead: ConsultationLeadRow) => {
    if (!window.confirm(`Delete inquiry from "${lead.full_name}" (${lead.reference_id})?`)) return;
    const supabase = getSupabaseClient();
    const { error } = await supabase.from('consultation_leads').delete().eq('id', lead.id);
    if (error) {
      setFeedback({ type: 'error', text: `Delete failed: ${error.message}` });
    } else {
      setLeads((prev) => prev.filter((row) => row.id !== lead.id));
      setFeedback({ type: 'success', text: 'Lead deleted.' });
    }
  };

  const formatClientWhatsApp = (rawPhone: string, lead: ConsultationLeadRow) => {
    const digits = rawPhone.replace(/[^0-9]/g, '');
    const greeting = encodeURIComponent(
      `Assalam-o-Alaikum ${lead.full_name}, thank you for contacting MBS Properties regarding ${lead.investment_interest} (Ref: ${lead.reference_id}). How may we assist you further?`
    );
    return `https://wa.me/${digits || contactDetails.companyWhatsapp}?text=${greeting}`;
  };

  return (
    <div className="space-y-6">
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0B1F33] border border-gold/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-xs space-y-1">
          <p className="font-extrabold text-navy dark:text-ivory uppercase tracking-wider flex items-center gap-2">
            <Users className="w-4 h-4 text-gold" />
            <span>Consultation Form Leads ({leads.length})</span>
          </p>
          <p className="text-neutral-600 dark:text-white/70">
            Har submitted consultation inquiry yahan save hoti hai aur client ka WhatsApp message +92 320 7000699 par forward hota hai.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['All', ...LEAD_STATUSES] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                statusFilter === st
                  ? 'bg-gold text-navy-950'
                  : 'bg-neutral-50 dark:bg-[#06121F] text-neutral-600 dark:text-white/75 border border-black/10 dark:border-white/10'
              }`}
            >
              {st}
            </button>
          ))}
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

      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-gold" />
        </div>
      ) : leads.length === 0 ? (
        <div className="p-10 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 text-center text-sm font-bold text-navy dark:text-ivory">
          No consultation inquiries in this status yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {leads.map((lead) => (
            <div
              key={lead.id}
              className="p-5 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gold">
                  <span>{lead.reference_id}</span>
                  <span>•</span>
                  <span>{lead.country}</span>
                  <span>•</span>
                  <span>{lead.investor_type}</span>
                  <span>•</span>
                  <span className="text-neutral-500 dark:text-white/50">
                    {new Date(lead.created_at).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-navy dark:text-ivory">
                  {lead.full_name} — <span className="text-gold">{lead.investment_interest}</span>
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-600 dark:text-white/75">
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Phone className="w-3.5 h-3.5 text-gold" />
                    {lead.phone}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-gold" />
                    {lead.email}
                  </span>
                </div>
                {lead.message && (
                  <p className="text-xs text-neutral-600 dark:text-white/70 pt-1 italic">
                    &ldquo;{lead.message}&rdquo;
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <select
                  aria-label={`Change lead status for ${lead.full_name}`}
                  value={lead.status}
                  onChange={(e) => handleStatusUpdate(lead.id, e.target.value as LeadStatus)}
                  className="px-3 py-2 rounded-lg bg-neutral-50 dark:bg-[#06121F] border border-black/15 dark:border-white/15 text-xs font-bold text-navy dark:text-ivory"
                >
                  {LEAD_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <a
                  href={formatClientWhatsApp(lead.phone, lead)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Reply WA</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleDeleteLead(lead)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-600 dark:text-rose-300 hover:text-white text-xs font-bold transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
