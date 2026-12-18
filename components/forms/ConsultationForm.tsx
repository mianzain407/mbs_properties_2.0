'use client';

import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2, Shield, MessageSquare } from 'lucide-react';
import { contactDetails } from '@/data/navigation';
import { ConsultationRequest } from '@/types';

interface ConsultationFormProps {
  defaultProject?: string;
  className?: string;
}

const TARGET_ALLOCATION_OPTIONS = [
  { value: 'Burj Quaid (82-Storey Skyscraper)', label: 'Burj Quaid (82-Storey Skyscraper — ABS)' },
  { value: 'Pearl One Courtyard (Luxury Residential)', label: 'Pearl One Courtyard (Luxury Residential — ABS)' },
  { value: 'Pearl One Tower (Commercial Office)', label: 'Pearl One Tower (Corporate & Commercial — ABS)' },
  { value: 'Urban City Lahore (City Venture, Oasis, Tech & Fest)', label: 'Urban City Lahore (Venture, Oasis, Tech & Fest)' },
  { value: 'Etihad Town Lahore (Phase 5 Priority & Phases 1-4)', label: 'Etihad Town Lahore (Phase 5 Priority & Phases 1–4)' },
  { value: 'Commercial Real Estate (Vista, Etihad & Plazas)', label: 'Commercial Real Estate (Commercial Vista, Etihad & Plazas)' },
  { value: 'ABS Developers Portfolio Consultation', label: 'General ABS Developers Portfolio Consultation' },
  { value: 'Bespoke Portfolio Advisory', label: 'Bespoke Real Estate Advisory' },
];

export function ConsultationForm({ defaultProject, className = '' }: ConsultationFormProps) {
  const initialProject = defaultProject || TARGET_ALLOCATION_OPTIONS[0].value;
  const projectOptions =
    defaultProject && !TARGET_ALLOCATION_OPTIONS.some((o) => o.value === defaultProject)
      ? [{ value: defaultProject, label: defaultProject }, ...TARGET_ALLOCATION_OPTIONS]
      : TARGET_ALLOCATION_OPTIONS;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: 'Pakistan',
    investmentInterest: initialProject,
    capitalBracket: 'Official Payment Plan Inquiry',
    investorType: 'Overseas Pakistani' as ConsultationRequest['investorType'],
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [whatsappDispatchUrl, setWhatsappDispatchUrl] = useState('');
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full legal or corporate name is required (min 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }
    if (!formData.phone || formData.phone.trim().length < 7) {
      newErrors.phone = 'Please provide an active phone or WhatsApp number with country code.';
    }
    if (!formData.country) {
      newErrors.country = 'Please select your country of residence.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        const waFallback = `https://wa.me/${contactDetails.companyWhatsapp}?text=${encodeURIComponent(
          `Assalam-o-Alaikum MBS Properties (Ref: ${data.referenceId})\nName: ${formData.fullName.trim()}\nPhone: ${formData.phone.trim()}\nEmail: ${formData.email.trim()}\nCountry: ${formData.country}\nProfile: ${formData.investorType}\nProject: ${formData.investmentInterest}\nDetails: ${formData.message.trim() || 'Private consultation request'}`
        )}`;
        const finalWaUrl = data.whatsappUrl || waFallback;
        setReferenceId(data.referenceId);
        setWhatsappDispatchUrl(finalWaUrl);
        setIsSuccess(true);
        if (typeof window !== 'undefined') {
          window.open(finalWaUrl, '_blank', 'noopener,noreferrer');
        }
      } else {
        setApiError(data.error || 'Submission failed. Please connect directly via WhatsApp.');
      }
    } catch {
      setApiError('Network connection issue. Please connect with our direct WhatsApp desk.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className={`p-8 sm:p-10 rounded-sm bg-white dark:bg-navy-900 border border-gold/40 text-center shadow-lg ${className}`}>
        <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/40 flex items-center justify-center mx-auto text-gold mb-5">
          <CheckCircle className="w-7 h-7" />
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gold">
          Private Client Mandate Registered
        </span>
        <h3 className="text-2xl font-bold tracking-tight text-navy dark:text-ivory mt-1">
          Inquiry Successfully Lodged
        </h3>
        <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300 max-w-md mx-auto leading-relaxed">
          Thank you, <span className="font-semibold">{formData.fullName}</span>. An executive advisor from the {contactDetails.brandName} Private Advisory Desk will review your parameters and initiate contact within 24 business hours.
        </p>
        <div className="mt-5 p-3.5 bg-neutral-50 dark:bg-navy-950 rounded border border-black/5 dark:border-white/5 inline-block text-xs font-mono text-neutral-500 dark:text-neutral-400">
          Advisory Reference: <span className="text-gold font-bold">{referenceId}</span>
        </div>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setIsSuccess(false);
              setFormData({
                fullName: '',
                email: '',
                phone: '',
                country: 'Pakistan',
                investmentInterest: initialProject,
                capitalBracket: 'Official Payment Plan Inquiry',
                investorType: 'Overseas Pakistani',
                message: '',
              });
            }}
            className="w-full sm:w-auto px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded border border-neutral-300 dark:border-neutral-700 text-navy dark:text-ivory hover:border-gold transition-colors"
          >
            Submit Another Request
          </button>
          <a
            href={
              whatsappDispatchUrl ||
              `https://wa.me/${contactDetails.companyWhatsapp}?text=Hello%20MBS%20Properties,%20I%20just%20submitted%20advisory%20inquiry%20reference%20${referenceId}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded bg-[#25D366] text-white hover:bg-[#1EBE5D] transition-colors shadow-sm"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Send on WhatsApp ({contactDetails.companyMobileDisplay})
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`p-6 sm:p-10 rounded-sm bg-white dark:bg-navy-900 border border-black/8 dark:border-white/10 shadow-lg ${className}`}
      noValidate
    >
      {/* Header */}
      <div className="border-b border-black/5 dark:border-white/5 pb-6 mb-6">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gold">
            Confidential Advisory
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] text-neutral-500 dark:text-neutral-400">
            <Shield className="w-3 h-3 text-gold" />
            Strict Fiduciary Confidentiality
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-navy dark:text-ivory mt-1">
          Initiate Private Client Consultation
        </h3>
        <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-300 font-light">
          Direct advisory consultation with {contactDetails.brandName} leadership. Zero automated spam or cold sales pressure.
        </p>
      </div>

      {apiError && (
        <div className="mb-6 p-3.5 rounded bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-600 dark:text-red-400">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{apiError}</span>
        </div>
      )}

      {/* Grid Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-navy dark:text-ivory/90 mb-1.5">
            Full Legal / Corporate Name <span className="text-gold">*</span>
          </label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="e.g. Tariq Mansoor"
            className={`w-full px-3.5 py-2.5 text-sm rounded bg-ivory/50 dark:bg-navy-950 border ${
              errors.fullName ? 'border-red-500' : 'border-black/10 dark:border-white/10'
            } text-navy dark:text-ivory placeholder:text-neutral-400 focus:outline-none focus:border-gold transition-colors`}
          />
          {errors.fullName && (
            <p className="mt-1 text-[11px] text-red-500">{errors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-navy dark:text-ivory/90 mb-1.5">
            Email Address <span className="text-gold">*</span>
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="e.g. investor@domain.com"
            className={`w-full px-3.5 py-2.5 text-sm rounded bg-ivory/50 dark:bg-navy-950 border ${
              errors.email ? 'border-red-500' : 'border-black/10 dark:border-white/10'
            } text-navy dark:text-ivory placeholder:text-neutral-400 focus:outline-none focus:border-gold transition-colors`}
          />
          {errors.email && (
            <p className="mt-1 text-[11px] text-red-500">{errors.email}</p>
          )}
        </div>

        {/* WhatsApp / Phone */}
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-navy dark:text-ivory/90 mb-1.5">
            WhatsApp / Phone (with Country Code) <span className="text-gold">*</span>
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="e.g. +92 320 7000699 or +971 50 123 4567"
            className={`w-full px-3.5 py-2.5 text-sm rounded bg-ivory/50 dark:bg-navy-950 border ${
              errors.phone ? 'border-red-500' : 'border-black/10 dark:border-white/10'
            } text-navy dark:text-ivory placeholder:text-neutral-400 focus:outline-none focus:border-gold transition-colors`}
          />
          {errors.phone && (
            <p className="mt-1 text-[11px] text-red-500">{errors.phone}</p>
          )}
        </div>

        {/* Country of Residence */}
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-navy dark:text-ivory/90 mb-1.5">
            Country of Residence <span className="text-gold">*</span>
          </label>
          <select
            value={formData.country}
            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm rounded bg-ivory/50 dark:bg-navy-950 border border-black/10 dark:border-white/10 text-navy dark:text-ivory focus:outline-none focus:border-gold transition-colors"
          >
            <option value="Pakistan">Pakistan (Domestic)</option>
            <option value="United Arab Emirates">United Arab Emirates (UAE)</option>
            <option value="Saudi Arabia">Kingdom of Saudi Arabia (KSA)</option>
            <option value="Qatar">Qatar</option>
            <option value="United Kingdom">United Kingdom (UK)</option>
            <option value="United States">United States (USA)</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
            <option value="Other">Other International Jurisdiction</option>
          </select>
        </div>

        {/* Investor Profile */}
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-navy dark:text-ivory/90 mb-1.5">
            Investor Profile
          </label>
          <select
            value={formData.investorType}
            onChange={(e) =>
              setFormData({
                ...formData,
                investorType: e.target.value as ConsultationRequest['investorType'],
              })
            }
            className="w-full px-3.5 py-2.5 text-sm rounded bg-ivory/50 dark:bg-navy-950 border border-black/10 dark:border-white/10 text-navy dark:text-ivory focus:outline-none focus:border-gold transition-colors"
          >
            <option value="Overseas Pakistani">Overseas Pakistani Investor</option>
            <option value="Resident HNW">Resident High-Net-Worth Individual</option>
            <option value="Institutional / Corporate">Institutional / Corporate Entity</option>
            <option value="Family Office">Family Office / Wealth Trust</option>
          </select>
        </div>

        {/* Target Project / Interest */}
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-navy dark:text-ivory/90 mb-1.5">
            Target Project Allocation
          </label>
          <select
            value={formData.investmentInterest}
            onChange={(e) => setFormData({ ...formData, investmentInterest: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm rounded bg-ivory/50 dark:bg-navy-950 border border-black/10 dark:border-white/10 text-navy dark:text-ivory focus:outline-none focus:border-gold transition-colors"
          >
            {projectOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Specific Requirements / Message */}
      <div className="mt-5">
        <label className="block text-xs font-medium uppercase tracking-wider text-navy dark:text-ivory/90 mb-1.5">
          Inquiry Details & Payment Schedule Preference (Optional)
        </label>
        <textarea
          rows={3}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Specify unit requirements (bedrooms/sq ft), expected installment horizons, or overseas remittance questions..."
          className="w-full px-3.5 py-2.5 text-sm rounded bg-ivory/50 dark:bg-navy-950 border border-black/10 dark:border-white/10 text-navy dark:text-ivory placeholder:text-neutral-400 focus:outline-none focus:border-gold transition-colors"
        />
      </div>

      {/* Submit Button */}
      <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[11px] text-neutral-500 dark:text-neutral-400 max-w-sm">
          Information submitted is processed strictly under private client non-disclosure protocols by {contactDetails.brandName}.
        </p>

        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded bg-navy text-ivory dark:bg-gold dark:text-navy-950 hover:bg-navy-800 dark:hover:bg-gold-400 text-xs uppercase tracking-wider font-semibold transition-all duration-200 disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Registering Mandate...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Advisory Mandate</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
