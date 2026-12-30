import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { companyData } from '../data/companyData';
import { navigateTo } from '../utils/seo';
import HeroBackdrop from './HeroBackdrop';

const APPLE_EASE = [0.16, 1, 0.3, 1];

export default function Hero({ onOpenContact }) {
  const [remitPercent, setRemitPercent] = useState(90);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let current = 60;
    setRemitPercent(current);
    const interval = setInterval(() => {
      current += 3;
      if (current >= 90) {
        setRemitPercent(90);
        clearInterval(interval);
      } else {
        setRemitPercent(current);
      }
    }, 28);
    return () => clearInterval(interval);
  }, []);

  const primaryCorridor =
    companyData.office?.primaryCorridor ||
    'Lekki, Ikoyi, Victoria Island, Ikeja GRA, and Ogun State';

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-white to-[#FBF8F1] pt-8 pb-12 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <HeroBackdrop />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left column: Editorial copy & actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: APPLE_EASE }}
            className="lg:col-span-7 space-y-6 sm:space-y-8"
          >
            <div className="space-y-3.5 sm:space-y-5">
              <h1 className="font-serif text-[2.15rem] sm:text-5xl lg:text-[3.65rem] font-medium text-[#1D1D1F] tracking-[-0.025em] leading-[1.05] [text-wrap:balance]">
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
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-[15px] font-medium rounded-full text-white bg-brass hover:bg-brass-hover apple-press shadow-[0_6px_20px_rgba(138,98,24,0.22)] cursor-pointer"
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
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 text-[15px] font-medium rounded-full text-[#1D1D1F] bg-[#F5F5F7] hover:bg-slate-200/80 border border-black/[0.06] apple-press"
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

            {/* Unified Apple-grade management terms panel */}
            <dl className="grid grid-cols-3 divide-x divide-black/[0.07] apple-panel py-4 px-2 sm:py-5 sm:px-4 max-w-xl">
              <div className="px-2 sm:px-4">
                <dt className="text-xs sm:text-sm text-slate-600 font-semibold">Net remittance</dt>
                <dd className="mt-1 font-serif text-2xl sm:text-[2rem] font-bold text-[#8A6218] tabular-nums-lining leading-none">
                  {remitPercent}%
                </dd>
              </div>
              <div className="px-2 sm:px-4">
                <dt className="text-xs sm:text-sm text-slate-600 font-semibold">Payout window</dt>
                <dd className="mt-1 font-serif text-xl sm:text-[2rem] font-bold text-[#1D1D1F] tabular-nums-lining leading-none whitespace-nowrap">
                  24–48 hrs
                </dd>
              </div>
              <div className="px-2 sm:px-4">
                <dt className="text-xs sm:text-sm text-slate-600 font-semibold">Management fee</dt>
                <dd className="mt-1 font-serif text-xl sm:text-[2rem] font-bold text-[#1D1D1F] tabular-nums-lining leading-none whitespace-nowrap">
                  10% flat
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right column: Full-bleed framed architectural photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: APPLE_EASE }}
            className="lg:col-span-5"
          >
            <figure>
              <div className="overflow-hidden rounded-[22px] border border-black/[0.07] bg-[#F5F5F7] shadow-[0_14px_40px_rgba(0,0,0,0.08)] aspect-[16/10] lg:aspect-[4/5] group">
                <img
                  src="/images/hero-property.jpg"
                  alt="Managed residential property under Royal Haven stewardship in Lagos"
                  width="960"
                  height="1200"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 text-sm text-slate-600 leading-relaxed">
                Active residential and commercial management across {primaryCorridor}.
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
