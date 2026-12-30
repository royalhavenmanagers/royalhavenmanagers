import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function WhyChooseUs({ onOpenContact }) {
  const points = [
    {
      title: 'Transparent Operations',
      description: 'Digital rent statements and routine photo inspection updates in your portal.'
    },
    {
      title: 'Vetted Estate Expertise',
      description: 'Trained managers handling tenancy compliance, artisan oversight, and renewals.'
    },
    {
      title: 'Protected Rental Yield',
      description: 'Strict tenant screening and preventative maintenance to reduce vacancies.'
    }
  ];

  return (
    <section id="process" className="py-12 sm:py-16 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 sm:mb-10">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
            Why Landlords Choose Royal Haven
          </h2>
          {onOpenContact && (
            <button
              type="button"
              onClick={() => onOpenContact()}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#8A6218] hover:text-[#724F12] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Discuss your portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {points.map((pt) => (
            <div
              key={pt.title}
              className="p-5 sm:p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
            >
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-slate-900">
                {pt.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {pt.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
