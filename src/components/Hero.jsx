import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { companyData } from '../data/companyData';
import { navigateTo } from '../utils/seo';

export default function Hero({ onOpenContact }) {
  const primaryCorridor =
    companyData.office?.primaryCorridor ||
    'Lekki, Ikoyi, Victoria Island, Ikeja GRA, and Ogun State';

  return (
    <section
      id="home"
      className="bg-white pt-8 pb-12 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left column: Editorial copy & actions */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-3.5 sm:space-y-5">
              <h1 className="font-serif text-[2rem] sm:text-5xl lg:text-[3.5rem] font-medium text-slate-900 tracking-tight leading-[1.08]">
                Reliable rental income and{' '}
                <em className="italic font-normal text-brass">verifiable</em>{' '}
                care for your Nigerian property.
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-[54ch] [text-wrap:pretty]">
                90% net rent remitted within 48 hours, vetted tenants, and photo-verified inspections across Lagos and Ogun State.
              </p>
            </div>

            {/* Primary & secondary actions */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-[15px] font-medium rounded-lg text-white bg-brass hover:bg-brass-hover transition-colors cursor-pointer"
                >
                  <span>Schedule a consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="/calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/calculator');
                  }}
                  className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 text-[15px] font-medium rounded-lg text-slate-900 bg-white border border-slate-300 hover:border-slate-900 transition-colors"
                >
                  Calculate rental income
                </a>
              </div>

              <div>
                <a
                  href={companyData.brochureUrl || '/royal-haven-company-profile.pdf'}
                  download
                  className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-slate-700 hover:text-brass transition-colors"
                >
                  <Download className="w-4 h-4 text-slate-500" aria-hidden="true" />
                  <span>Download company profile (PDF)</span>
                </a>
              </div>
            </div>

            {/* Factual management terms ledger */}
            <dl className="grid grid-cols-3 divide-x divide-slate-200 bg-slate-50 border border-slate-200 rounded-xl py-4 px-2 sm:py-5 sm:px-4 max-w-xl">
              <div className="px-2 sm:px-4">
                <dt className="text-xs sm:text-sm text-slate-700 font-semibold">Net remittance</dt>
                <dd className="mt-1 font-serif text-2xl sm:text-[2rem] font-bold text-[#8A6218] tabular-nums-lining leading-none">
                  90%
                </dd>
              </div>
              <div className="px-2 sm:px-4">
                <dt className="text-xs sm:text-sm text-slate-700 font-semibold">Payout window</dt>
                <dd className="mt-1 font-serif text-xl sm:text-[2rem] font-bold text-slate-950 tabular-nums-lining leading-none whitespace-nowrap">
                  24–48 hrs
                </dd>
              </div>
              <div className="px-2 sm:px-4">
                <dt className="text-xs sm:text-sm text-slate-700 font-semibold">Management fee</dt>
                <dd className="mt-1 font-serif text-xl sm:text-[2rem] font-bold text-slate-950 tabular-nums-lining leading-none whitespace-nowrap">
                  10% flat
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: Full-bleed framed architectural photograph */}
          <div className="lg:col-span-5">
            <figure>
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 aspect-[16/10] lg:aspect-[4/5]">
                <img
                  src="/images/hero-property.jpg"
                  alt="Managed residential property under Royal Haven stewardship in Lagos"
                  width="960"
                  height="1200"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm text-slate-600 leading-relaxed">
                Active residential and commercial management across {primaryCorridor}.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
