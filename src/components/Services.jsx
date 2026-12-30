import React, { useState } from 'react';
import { Check, ArrowRight, ChevronDown } from 'lucide-react';
import { companyData } from '../data/companyData';

function formatServiceTitle(title) {
  if (!title) return '';
  return title
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .replace(/\bRoi\b/g, 'ROI');
}

export default function Services({ onOpenContact }) {
  const [openMobileId, setOpenMobileId] = useState(companyData.services[0]?.id || null);

  return (
    <section id="services" className="py-12 sm:py-20 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Split Header */}
        <div className="grid lg:grid-cols-12 gap-3 lg:gap-10 items-end mb-8 sm:mb-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-slate-900 tracking-tight leading-tight [text-wrap:balance]">
              Our Services
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-2xl [text-wrap:pretty]">
              Property management, tenant vetting, inspections, and legal documentation across Lagos and Ogun State. Tap any service below for details.
            </p>
          </div>
        </div>

        {/* Mobile: Compact Expandable Accordion (cuts mobile scroll by ~80%) */}
        <div className="md:hidden border-t border-b border-slate-200 divide-y divide-slate-200">
          {companyData.services.map((svc) => {
            const isOpen = openMobileId === svc.id;
            const title = formatServiceTitle(svc.title);
            return (
              <div key={svc.id} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenMobileId(isOpen ? null : svc.id)}
                  className="w-full min-h-[56px] py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] rounded-lg"
                >
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-slate-900 leading-snug">
                      {title}
                    </h3>
                    {!isOpen && (
                      <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">
                        {svc.description}
                      </p>
                    )}
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#8A6218]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="pb-5 space-y-4">
                    <div className="aspect-[16/9] w-full overflow-hidden rounded-lg bg-slate-100 border border-slate-200">
                      <img
                        src={svc.image}
                        alt={title}
                        width="800"
                        height="450"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">
                      {svc.description}
                    </p>

                    <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-slate-700">
                      {svc.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-1.5 leading-snug">
                          <Check className="w-3.5 h-3.5 text-[#8A6218] shrink-0 mt-0.5" strokeWidth={2} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onOpenContact && onOpenContact({ service: svc.title })}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-sm font-medium transition-colors duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Inquire about {title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop & Tablet: Clean 2-Column Editorial Grid */}
        <div className="hidden md:grid md:grid-cols-2 gap-6 lg:gap-7">
          {companyData.services.map((svc) => {
            const title = formatServiceTitle(svc.title);
            return (
              <article
                key={svc.id}
                className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                    <img
                      src={svc.image}
                      alt={title}
                      width="800"
                      height="450"
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="font-serif text-xl font-semibold text-slate-900 leading-snug">
                      {title}
                    </h3>

                    <p className="text-slate-700 text-sm leading-relaxed line-clamp-2">
                      {svc.description}
                    </p>

                    <ul className="grid grid-cols-2 gap-x-4 gap-y-2 pt-1 text-xs sm:text-sm text-slate-700">
                      {svc.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 leading-snug">
                          <Check className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" strokeWidth={2} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenContact && onOpenContact({ service: svc.title })}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 hover:border-[#8A6218] hover:text-[#8A6218] text-sm font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 group/btn"
                  >
                    <span>Inquire about this service</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform duration-200" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
