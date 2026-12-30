import React from 'react';
import { companyData } from '../data/companyData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-12 sm:py-20 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-7 sm:mb-10">
          <h2 className="font-serif text-[1.75rem] sm:text-4xl font-semibold text-slate-900 tracking-tight [text-wrap:balance]">
            Trusted by Property Owners
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-8">
          {companyData.testimonials.map((test) => (
            <figure
              key={test.name}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <blockquote className="font-serif text-lg sm:text-xl text-slate-900 leading-relaxed [text-wrap:pretty]">
                &ldquo;{test.comment}&rdquo;
              </blockquote>

              <figcaption className="pt-4 mt-5 border-t border-slate-200 flex items-end justify-between gap-3">
                <div>
                  <p className="font-serif font-semibold text-slate-900 text-lg">
                    {test.name}
                  </p>
                  <p className="text-sm text-slate-600">{test.role}</p>
                </div>
                <p className="text-sm font-medium text-slate-600 text-right">
                  {test.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
