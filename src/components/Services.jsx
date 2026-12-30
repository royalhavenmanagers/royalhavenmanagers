import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { companyData } from '../data/companyData';

function formatServiceTitle(title) {
  if (!title) return '';
  return title
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .replace(/\bRoi\b/g, 'ROI');
}

export default function Services({ onOpenContact }) {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Split Header */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14 sm:mb-16">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight leading-tight [text-wrap:balance]">
              Our Professional Services
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-2xl [text-wrap:pretty]">
              End-to-end property management, vetted tenant placement, scheduled inspections, and legal safeguards tailored for landlords in Lagos State, Ogun State, and the diaspora.
            </p>
          </div>
        </div>

        {/* Structured 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {companyData.services.map((svc, idx) => (
            <motion.article
              key={svc.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: (idx % 2) * 0.06 }}
              className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Clean Real Photography */}
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={svc.image}
                    alt={formatServiceTitle(svc.title)}
                    width="800"
                    height="500"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>

                {/* Body Copy */}
                <div className="p-6 sm:p-8 space-y-4">
                  <h3 className="font-serif text-2xl font-semibold text-slate-900 leading-snug">
                    {formatServiceTitle(svc.title)}
                  </h3>

                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    {svc.description}
                  </p>

                  {/* Structured Feature List */}
                  <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2.5 pt-2 text-sm text-slate-700">
                    {svc.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 leading-snug">
                        <Check
                          className="w-4 h-4 text-slate-500 shrink-0 mt-0.5"
                          strokeWidth={2}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Hairline Inquiry Button */}
              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenContact && onOpenContact({ service: svc.title })}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 hover:border-[#8A6218] hover:text-[#8A6218] text-sm font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 group/btn"
                >
                  <span>Inquire About This Service</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform duration-200" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
