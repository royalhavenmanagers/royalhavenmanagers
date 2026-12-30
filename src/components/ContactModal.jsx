import React, { useState, useEffect, useCallback } from 'react';
import { X, Send, CheckCircle, AlertCircle, Phone, MessageCircle, RotateCcw } from 'lucide-react';
import { portalStore } from '../data/portalStore';
import { companyData } from '../data/companyData';

const INITIAL_FORM_STATE = {
  fullName: '',
  phone: '',
  email: '',
  propertyType: 'Full Property Management',
  location: '',
  notes: ''
};

export default function ContactModal({ isOpen, onClose, initialData = null }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData((prev) => ({
          ...prev,
          propertyType: initialData.service || prev.propertyType || 'Full Property Management',
          location: initialData.location || prev.location || '',
          notes: initialData.notes || prev.notes || ''
        }));
      }
    } else {
      setSubmitted(false);
      setErrorMessage('');
    }
  }, [isOpen, initialData]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !submitting) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, submitting, onClose]);

  const dispatchInquiry = useCallback(async () => {
    setSubmitting(true);
    setErrorMessage('');

    // Save lead to local portal store so it is also captured in the local inbox
    try {
      portalStore.saveInquiry({
        name: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        service: formData.propertyType,
        location: formData.location,
        notes: formData.notes
      });
    } catch {
      // Non-blocking local capture
    }

    let isSuccess = false;

    // 1. Primary: Dispatch via backend endpoint (/api/contact)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (res.ok && data.success) {
          isSuccess = true;
        }
      }
    } catch (apiErr) {
      console.warn('Backend serverless notice:', apiErr.message);
    }

    // 2. Direct Supabase Fallback: Attempt direct insert if /api/contact failed
    if (!isSuccess) {
      try {
        const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
        const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
        if (SUPABASE_URL && SUPABASE_KEY) {
          const sbHeaders = {
            'Content-Type': 'application/json',
            apikey: SUPABASE_KEY
          };
          if (typeof SUPABASE_KEY === 'string' && SUPABASE_KEY.split('.').length === 3) {
            sbHeaders.Authorization = `Bearer ${SUPABASE_KEY}`;
          }
          const sbRes = await fetch(`${SUPABASE_URL}/rest/v1/inquiries`, {
            method: 'POST',
            headers: sbHeaders,
            body: JSON.stringify({
              name: formData.fullName,
              phone: formData.phone,
              email: formData.email,
              service: formData.propertyType,
              location: formData.location,
              notes: formData.notes
            })
          });

          if (sbRes.ok) {
            isSuccess = true;
          }
        }
      } catch (sbErr) {
        console.warn('Direct Supabase lead logging notice:', sbErr.message);
      }
    }

    setSubmitting(false);

    if (isSuccess) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData(INITIAL_FORM_STATE);
        onClose();
      }, 3500);
    } else {
      setErrorMessage(
        'We could not submit your consultation request right now. Please try again, or contact our team directly via WhatsApp or phone.'
      );
    }
  }, [formData, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    await dispatchInquiry();
  };

  if (!isOpen) return null;

  const whatsappText = encodeURIComponent(
    `Hello Royal Haven, I would like a consultation regarding ${formData.propertyType}${
      formData.location ? ` in ${formData.location}` : ''
    }.${formData.fullName ? ` Name: ${formData.fullName}.` : ''}`
  );
  const whatsappHref = `https://wa.me/${companyData.whatsapp}?text=${whatsappText}`;
  const primaryPhone = companyData.phones?.[0] || '08153785297';
  const formattedPrimaryPhone = companyData.formattedPhones?.[0] || '+234 815 378 5297';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-xl p-6 sm:p-8 my-8 shadow-xl text-[#0F172A]">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          disabled={submitting}
          aria-label="Close consultation modal"
          className="absolute top-5 right-5 p-2 text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors disabled:opacity-50"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-10 space-y-4">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3
              id="contact-modal-title"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F172A]"
            >
              Consultation Request Received
            </h3>
            <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
              Thank you for contacting Royal Haven Realty &amp; Property Managers Ltd. A property manager will review your request and respond shortly.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-1.5 pr-10">
              <p className="text-sm font-medium text-[#8A6218]">
                Direct Consultation
              </p>
              <h3
                id="contact-modal-title"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#0F172A]"
              >
                Speak with Royal Haven
              </h3>
              <p className="text-sm text-slate-600">
                Share your property details and management needs below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-sm font-medium text-[#0F172A] mb-1.5"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#8A6218] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-[#0F172A] mb-1.5"
                  >
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 08153785297"
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#8A6218] transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#0F172A] mb-1.5"
                  >
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. name@domain.com"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck="false"
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#8A6218] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-medium text-[#0F172A] mb-1.5"
                  >
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-[#0F172A] focus:outline-none focus:border-[#8A6218] transition-colors"
                  >
                    <option value="Full Property Management">Full Property Management</option>
                    <option value="Facility & Maintenance Management">Facility &amp; Maintenance Management</option>
                    <option value="Lettings & Leasing">Lettings &amp; Leasing</option>
                    <option value="Estate Surveying & Valuation">Estate Surveying &amp; Valuation</option>
                    <option value="Tenant Screening & Vetting">Tenant Screening &amp; Vetting</option>
                    <option value="Property Documentation">Property Documentation</option>
                    <option value="Routine Property Inspection">Routine Property Inspection</option>
                    <option value="Property Management Advisory">Property Management Advisory</option>
                    <option value="Other / Not Sure">Other / Not Sure</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-location"
                  className="block text-sm font-medium text-[#0F172A] mb-1.5"
                >
                  Property Location (City / State)
                </label>
                <input
                  id="contact-location"
                  name="location"
                  type="text"
                  autoComplete="address-level2"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g. Lekki, Lagos or Abeokuta, Ogun State"
                  className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#8A6218] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-notes"
                  className="block text-sm font-medium text-[#0F172A] mb-1.5"
                >
                  Message / Property Details
                </label>
                <textarea
                  id="contact-notes"
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Describe your property type, number of units, or management requirements..."
                  className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#8A6218] transition-colors resize-none"
                ></textarea>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="p-4 bg-red-50 border border-red-200 rounded-xl space-y-3 text-sm text-red-900"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{errorMessage}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={dispatchInquiry}
                      disabled={submitting}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-red-200 text-xs font-semibold text-red-800 hover:bg-red-100 transition-colors disabled:opacity-60"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Retry Submission</span>
                    </button>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Message on WhatsApp</span>
                    </a>
                    <a
                      href={`tel:${primaryPhone}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call {formattedPrimaryPhone}</span>
                    </a>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-5 text-sm font-semibold rounded-xl bg-[#8A6218] text-white hover:bg-[#724F12] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>{submitting ? 'Sending Request...' : 'Send Consultation Request'}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
