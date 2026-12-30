import React from 'react';
import { motion } from 'framer-motion';
import { companyData } from '../data/companyData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-4 mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight [text-wrap:balance]">
            Trusted by Property Owners
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed [text-wrap:pretty]">
            See what property owners say about our management service and responsiveness.
          </p>
        </div>

        {/* 2-Column Editorial Quote Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {companyData.testimonials.map((test, idx) => (
            <motion.figure
              key={test.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="block font-serif text-5xl sm:text-6xl leading-none text-[#8A6218] select-none mb-4"
                >
                  “
                </span>
                <blockquote className="font-serif text-lg sm:text-xl text-slate-900 leading-relaxed [text-wrap:pretty]">
                  {test.comment}”
                </blockquote>
              </div>

              <figcaption className="pt-6 mt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <p className="font-serif font-semibold text-slate-900 text-lg">
                    {test.name}
                  </p>
                  <p className="text-sm text-slate-600">
                    {test.role}
                  </p>
                </div>
                <p className="text-sm font-medium text-slate-600">
                  {test.location}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
