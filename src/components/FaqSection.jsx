import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '../data/faqData';

export default function FaqSection({ onOpenContact }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-12 sm:py-20 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 sm:mb-10">
          <div>
            <h2 className="font-serif text-[1.75rem] sm:text-4xl font-semibold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-slate-600 mt-1.5">
              Straight answers on fees, rent remittance, tenant vetting, and diaspora management.
            </p>
          </div>
          {onOpenContact && (
            <button
              type="button"
              onClick={() => onOpenContact()}
              className="text-[15px] font-medium text-[#8A6218] hover:text-[#724F12] transition-colors cursor-pointer self-start sm:self-auto shrink-0"
            >
              Ask another question →
            </button>
          )}
        </div>

        <div className="border-t border-b border-slate-200 divide-y divide-slate-200">
          {faqItems.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full min-h-[56px] py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] rounded-lg"
                >
                  <span className="font-medium text-base sm:text-[1.0625rem] text-slate-900 leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#8A6218]' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 pr-6 text-base text-slate-700 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
