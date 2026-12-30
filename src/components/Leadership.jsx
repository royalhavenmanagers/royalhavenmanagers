import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { companyData } from '../data/companyData';

export default function Leadership({ onOpenContact }) {
  const [ceoImageIdx, setCeoImageIdx] = useState(0);
  const ceo = companyData.leadership[0];

  return (
    <section id="leadership" className="py-20 sm:py-28 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight [text-wrap:balance]">
            Executive Leadership
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 lg:p-12"
        >
          <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Portrait Column */}
            <div className="md:col-span-5 lg:col-span-4 flex flex-col items-start">
              <div className="w-full max-w-sm aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                <img
                  src={ceo.images[ceoImageIdx]}
                  alt={ceo.name}
                  className="w-full h-full object-cover object-top transition-transform duration-300"
                />
              </div>

              {ceo.images && ceo.images.length > 1 && (
                <button
                  type="button"
                  onClick={() => setCeoImageIdx((prev) => (prev === 0 ? 1 : 0))}
                  className="mt-3 min-h-[44px] inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-900 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 rounded-lg px-1"
                >
                  {ceoImageIdx === 0 ? 'View alternate portrait' : 'View classic portrait'}
                </button>
              )}
            </div>

            {/* Editorial Bio & Quote Column */}
            <div className="md:col-span-7 lg:col-span-8 flex flex-col justify-between space-y-8">
              <div className="space-y-2">
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
                  {ceo.name}
                </h3>
                <p className="text-base font-medium text-slate-600">
                  {ceo.title}
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-[65ch] [text-wrap:pretty]">
                {ceo.bio}
              </p>

              <figure className="pt-2">
                <span
                  aria-hidden="true"
                  className="block font-serif text-5xl leading-none text-[#8A6218] select-none mb-2"
                >
                  “
                </span>
                <blockquote className="font-serif text-xl sm:text-2xl text-slate-900 italic leading-snug max-w-[54ch] [text-wrap:pretty]">
                  {ceo.quote}”
                </blockquote>
              </figure>

              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-sm text-slate-600 leading-snug">
                  <p className="font-medium text-slate-900">Office of the Managing Director</p>
                  <p>Serving property owners across Lagos and Ogun State</p>
                </div>

                <button
                  type="button"
                  onClick={onOpenContact}
                  className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-lg bg-[#8A6218] hover:bg-[#724F12] text-white text-sm font-medium transition-colors duration-200 inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 shrink-0"
                >
                  <span>Request Executive Consultation</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
