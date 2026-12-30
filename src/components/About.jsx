import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Check, Shield, Building2, UserCheck, FileText } from 'lucide-react';
import { companyData } from '../data/companyData';

const PILLARS = [
  {
    icon: Building2,
    title: 'Property Management',
    description: 'Day-to-day oversight of residential and commercial assets with transparent reporting and disciplined care.',
  },
  {
    icon: UserCheck,
    title: 'Tenant Screening',
    description: 'Thorough identity, employment, and guarantor verification to place reliable, solvent tenants.',
  },
  {
    icon: FileText,
    title: 'Legal Documentation',
    description: 'Accurate tenancy agreements, title checks, and compliance records that safeguard landlord rights.',
  },
  {
    icon: Shield,
    title: 'Accountability',
    description: 'Scheduled rent remittance and routine photographic condition reports delivered directly to owners.',
  },
];

function formatTitleCase(text) {
  if (!text) return '';
  return text
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function About() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'vision-mission', label: 'Vision & Mission' },
    { id: 'values', label: 'Core Values' },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Header */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight leading-tight [text-wrap:balance]">
              About Royal Haven
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-2xl [text-wrap:pretty]">
              {companyData.about.description}
            </p>
          </div>
        </div>

        {/* Clean Underline Tab Bar */}
        <div
          role="tablist"
          aria-label="About Royal Haven sections"
          className="flex flex-wrap gap-6 sm:gap-8 border-b border-slate-200 mb-10 sm:mb-12"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] pb-3.5 text-sm sm:text-base font-medium border-b-2 -mb-px transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 ${
                  isActive
                    ? 'border-[#8A6218] text-[#8A6218]'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}
        <div className="min-h-[360px]">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start"
            >
              {/* Left Narrative & Typographic Pull-Quote */}
              <div className="lg:col-span-5 space-y-6">
                <blockquote className="relative pt-2">
                  <span
                    aria-hidden="true"
                    className="font-serif text-5xl leading-none text-slate-300 select-none block -mb-3"
                  >
                    &ldquo;
                  </span>
                  <p className="font-serif text-2xl sm:text-3xl italic font-normal text-slate-900 leading-snug">
                    {companyData.about.quote}&rdquo;
                  </p>
                </blockquote>

                <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                  We specialize strictly in professional property management, thorough tenant screening, lettings and leasing oversight, facility maintenance, routine property inspections, and transparent rent remittance.
                </p>

                <p className="text-slate-600 text-base leading-relaxed">
                  Our responsibility is to protect landlord investments while delivering dependable service built on integrity, professionalism, and accountability. Every property under our care is managed with the same commitment as if it were our own.
                </p>
              </div>

              {/* Right 2x2 Operational Pillars */}
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="bg-white p-6 sm:p-7 rounded-xl border border-slate-200 space-y-3"
                    >
                      <Icon className="w-6 h-6 text-slate-700" strokeWidth={1.75} />
                      <h3 className="font-serif text-xl font-semibold text-slate-900">
                        {pillar.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'vision-mission' && (
            <motion.div
              key="vision-mission"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="grid md:grid-cols-2 gap-6 lg:gap-8"
            >
              <div className="bg-white p-8 sm:p-10 rounded-xl border border-slate-200 space-y-5">
                <div className="w-11 h-11 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
                  <Target className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900">
                  Our Vision
                </h3>
                <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                  &ldquo;{companyData.about.vision}&rdquo;
                </p>
              </div>

              <div className="bg-white p-8 sm:p-10 rounded-xl border border-slate-200 space-y-5">
                <div className="w-11 h-11 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
                  <Compass className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900">
                  Our Mission
                </h3>
                <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                  &ldquo;{companyData.about.mission}&rdquo;
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'values' && (
            <motion.div
              key="values"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
            >
              {companyData.values.map((val, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 sm:p-7 rounded-xl border border-slate-200 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
                      <Check className="w-4 h-4" strokeWidth={2} />
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-slate-900">
                      {formatTitleCase(val.title)}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
