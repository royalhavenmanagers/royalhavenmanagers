import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Check, Shield, Building2, UserCheck, FileText } from 'lucide-react';
import { companyData } from '../data/companyData';

const PILLARS = [
  {
    icon: Building2,
    title: 'Property Oversight',
    description: 'Day-to-day asset care with scheduled reporting.',
  },
  {
    icon: UserCheck,
    title: 'Tenant Vetting',
    description: 'ID, income, and guarantor checks before move-in.',
  },
  {
    icon: FileText,
    title: 'Legal Protection',
    description: 'Verified agreements and compliance records.',
  },
  {
    icon: Shield,
    title: 'Direct Remittance',
    description: '90% net rent paid within 24–48 hours.',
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
    <section id="about" className="py-12 sm:py-20 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header */}
        <div className="grid lg:grid-cols-12 gap-3 lg:gap-10 items-end mb-7 sm:mb-10">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-slate-900 tracking-tight leading-tight [text-wrap:balance]">
              About Royal Haven
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-2xl [text-wrap:pretty]">
              {companyData.about.description}
            </p>
          </div>
        </div>

        {/* Clean Underline Tab Bar */}
        <div
          role="tablist"
          aria-label="About Royal Haven sections"
          className="flex gap-5 sm:gap-8 border-b border-slate-200 mb-7 sm:mb-9 overflow-x-auto"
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
                className={`min-h-[44px] pb-3 text-sm font-medium border-b-2 -mb-px whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 ${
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
        <div>
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Left Concise Quote & Statement */}
              <div className="lg:col-span-5 space-y-4">
                <blockquote className="font-serif text-xl sm:text-2xl italic font-normal text-slate-900 leading-snug">
                  &ldquo;{companyData.about.quote}&rdquo;
                </blockquote>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  Every property under our care is managed with strict tenant vetting, preventative maintenance, and transparent financial reporting for local and diaspora landlords.
                </p>
              </div>

              {/* Right Compact 2x2 Operational Pillars (stays 2-col on mobile) */}
              <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-5">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 space-y-2"
                    >
                      <Icon className="w-5 h-5 text-slate-700" strokeWidth={1.75} />
                      <h3 className="font-serif text-base sm:text-lg font-semibold text-slate-900 leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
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
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="grid md:grid-cols-2 gap-4 sm:gap-6"
            >
              <div className="bg-white p-5 sm:p-8 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
                    <Target className="w-4 h-4" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900">
                    Our Vision
                  </h3>
                </div>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  &ldquo;{companyData.about.vision}&rdquo;
                </p>
              </div>

              <div className="bg-white p-5 sm:p-8 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
                    <Compass className="w-4 h-4" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900">
                    Our Mission
                  </h3>
                </div>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  &ldquo;{companyData.about.mission}&rdquo;
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'values' && (
            <motion.div
              key="values"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5"
            >
              {companyData.values.map((val, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-md bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
                      <Check className="w-3.5 h-3.5" strokeWidth={2} />
                    </span>
                    <h3 className="font-serif text-base sm:text-lg font-semibold text-slate-900 leading-snug">
                      {formatTitleCase(val.title)}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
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
