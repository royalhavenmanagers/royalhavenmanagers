import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function WhyChooseUs({ onOpenContact }) {
  const points = [
    {
      title: 'Transparent Operations',
      description:
        'We believe in openness and clear communication. Our clients receive full visibility, financial statements, and regular inspection updates on their properties.'
    },
    {
      title: 'Professional Expertise',
      description:
        'Our team consists of trained estate managers with deep industry knowledge and proven experience in property management and tenancy compliance.'
    },
    {
      title: 'Maximum Return on Investment',
      description:
        'We implement preventative maintenance and tenant vetting strategies that protect property value, minimize vacancies, and secure prompt rental income.'
    }
  ];

  return (
    <section id="process" className="py-20 sm:py-28 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Statement */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight [text-wrap:balance]">
              Why Choose Royal Haven
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[44ch] [text-wrap:pretty]">
              Structured estate stewardship built around accountable financial reporting, disciplined tenant selection, and long-term asset preservation.
            </p>
            {onOpenContact && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#8A6218] hover:text-[#724F12] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 rounded-lg px-1"
                >
                  <span>Discuss your portfolio with our team</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Structured 3-Row Architectural Breakdown */}
          <div className="lg:col-span-7 border-t border-b border-slate-200 divide-y divide-slate-200">
            {points.map((pt, idx) => (
              <motion.div
                key={pt.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className="py-8 sm:py-10 space-y-3"
              >
                <h3 className="font-serif text-2xl sm:text-[1.625rem] font-semibold text-slate-900 tracking-tight">
                  {pt.title}
                </h3>
                <p className="text-base text-slate-700 leading-relaxed max-w-[60ch] [text-wrap:pretty]">
                  {pt.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
