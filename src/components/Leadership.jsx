import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { companyData } from '../data/companyData';

export default function Leadership({ onOpenContact }) {
  const [ceoImageIdx, setCeoImageIdx] = useState(0);
  const ceo = companyData.leadership[0];

  return (
    <section id="leadership" className="py-12 sm:py-20 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-6 sm:mb-10">
          <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-slate-900 tracking-tight [text-wrap:balance]">
            Executive Leadership
          </h2>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 lg:p-10">
          <div className="grid md:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Compact Header + Portrait on Mobile; Full Portrait Column on Desktop */}
            <div className="md:col-span-4 lg:col-span-3 flex items-center md:flex-col md:items-start gap-4">
              <div className="w-24 h-28 sm:w-32 sm:h-36 md:w-full md:h-auto md:aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                <img
                  src={ceo.images[ceoImageIdx]}
                  alt={ceo.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="md:hidden space-y-1">
                <h3 className="font-serif text-xl font-semibold text-slate-900 leading-snug">
                  {ceo.name}
                </h3>
                <p className="text-xs font-medium text-slate-600">{ceo.title}</p>
                {ceo.images && ceo.images.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setCeoImageIdx((prev) => (prev === 0 ? 1 : 0))}
                    className="pt-1 text-xs font-medium text-[#8A6218] underline underline-offset-4 cursor-pointer"
                  >
                    {ceoImageIdx === 0 ? 'Alternate portrait' : 'Classic portrait'}
                  </button>
                )}
              </div>

              {ceo.images && ceo.images.length > 1 && (
                <button
                  type="button"
                  onClick={() => setCeoImageIdx((prev) => (prev === 0 ? 1 : 0))}
                  className="hidden md:inline-flex mt-2 min-h-[40px] items-center text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-900 transition-colors cursor-pointer"
                >
                  {ceoImageIdx === 0 ? 'View alternate portrait' : 'View classic portrait'}
                </button>
              )}
            </div>

            {/* Editorial Bio & Quote Column */}
            <div className="md:col-span-8 lg:col-span-9 flex flex-col justify-between space-y-5">
              <div className="hidden md:block space-y-1">
                <h3 className="font-serif text-3xl font-semibold text-slate-900 tracking-tight">
                  {ceo.name}
                </h3>
                <p className="text-sm font-medium text-slate-600">{ceo.title}</p>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-[65ch]">
                {ceo.bio}
              </p>

              <blockquote className="font-serif text-lg sm:text-xl text-slate-900 italic leading-snug max-w-[54ch]">
                &ldquo;{ceo.quote}&rdquo;
              </blockquote>

              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-slate-600">
                  Office of the Managing Director — Lagos &amp; Ogun State
                </p>

                <button
                  type="button"
                  onClick={onOpenContact}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg bg-[#8A6218] hover:bg-[#724F12] text-white text-sm font-medium transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                >
                  <span>Request consultation</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
