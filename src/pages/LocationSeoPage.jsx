import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check, MapPin, ShieldCheck, Calculator } from 'lucide-react';
import FaqSection from '../components/FaqSection';
import { applyRouteSeo, navigateTo } from '../utils/seo';

export const LOCATION_PAGES = {
  lagos: {
    path: '/property-management-lagos',
    seoTitle: 'Property Management Company in Lagos (Lekki, Ikoyi, VI, Ikeja) | Royal Haven',
    seoDescription:
      'Trusted property managers in Lagos State. Full-service residential & commercial property management, tenant screening, facility maintenance, service charge administration, and 90% net rent remittance.',
    badge: 'Lagos State Property Management',
    h1: 'Trusted Property Managers in Lagos State',
    lead:
      'Royal Haven Realty & Property Managers Ltd. manages residential blocks, luxury duplexes, and commercial plazas across Lagos — delivering 90% net rent remittance within 48 hours, verified tenants, and transparent facility management.',
    areas: [
      'Lekki Phase 1',
      'Ikoyi',
      'Victoria Island',
      'Ikeja GRA',
      'Magodo Phase 1 & 2',
      'Ajah & Sangotedo',
      'Surulere',
      'Yaba & Maryland',
    ],
    highlights: [
      {
        title: 'Lagos Tenancy Law Compliance',
        detail: 'Properly drafted tenancy agreements, statutory notices, and verified tenant documentation to prevent rent default disputes.',
      },
      {
        title: 'Service Charge & Facility Management',
        detail: 'Transparent service charge budgeting, security & utility oversight, and vetted artisan supervision with zero hidden markups.',
      },
      {
        title: '90% Net Remittance in 24–48 Hours',
        detail: 'Direct bank payout with itemized digital statements accessible anytime in your 24/7 Owner Portal.',
      },
    ],
  },
  ogun: {
    path: '/property-management-ogun',
    seoTitle: 'Property Managers in Ogun State (Abeokuta, Mowe, Ibafo, Arepo, Sagamu) | Royal Haven',
    seoDescription:
      'Professional property & estate management in Ogun State covering Abeokuta, Mowe, Ibafo, Arepo, Magboro, Sango-Ota, and Sagamu. Vetted tenants, routine inspections, and prompt 90% rent remittance.',
    badge: 'Ogun State & Lagos-Ibadan Corridor',
    h1: 'Professional Property Managers in Ogun State',
    lead:
      'From residential estates in Abeokuta to fast-growing rental properties along the Lagos-Ibadan Expressway corridor (Arepo, Magboro, Mowe, Ibafo, Sagamu, and Sango-Ota), we protect your asset and remit 90% of collected rent directly to you.',
    areas: [
      'Abeokuta (Oke-Ilewo & GRA)',
      'Arepo',
      'Magboro',
      'Mowe & Ibafo',
      'Sagamu',
      'Sango-Ota',
      'Redemption Camp Axis',
      'Lagos-Ibadan Corridor',
    ],
    highlights: [
      {
        title: 'Dedicated On-Ground Inspections',
        detail: 'Scheduled physical visits with dated photographic condition reports so out-of-state and Lagos-based owners never fly blind.',
      },
      {
        title: 'Rigorous Tenant Screening',
        detail: 'Government ID checks, employment and income verification, and solvent guarantor profiling before any keys are handed over.',
      },
      {
        title: 'Preventative Maintenance & Rent Collection',
        detail: 'Structured rent reminders, direct bank remittance within 48 hours, and vetted local artisans with upfront quotes.',
      },
    ],
  },
  diaspora: {
    path: '/diaspora-landlords',
    seoTitle: 'Diaspora Landlord Property Management in Nigeria (UK, USA, Canada) | Royal Haven',
    seoDescription:
      'Manage your Nigerian property from the UK, USA, or Canada without caretaker stress. Royal Haven provides 90% net rent remittance, photo-verified inspections, vetted tenants, and a 24/7 Owner Portal.',
    badge: 'Diaspora Landlord Stewardship',
    h1: 'Hands-Free Property Management for Diaspora Landlords',
    lead:
      'Owning real estate in Lagos or Ogun State while living in the UK, US, Canada, or Europe should not rely on informal caretakers. Royal Haven gives you verified tenants, dated photo inspections, and 90% net rent remitted directly to your account.',
    areas: [
      'UK-Based Landlords (GBP)',
      'US-Based Landlords (USD)',
      'Canada-Based Landlords (CAD)',
      'Lagos Island & Mainland Assets',
      'Ogun State Estates',
      '24/7 Digital Owner Portal',
    ],
    highlights: [
      {
        title: 'Zero Caretaker Leakage',
        detail: 'Every rent payment, management fee (10% flat), and pre-approved repair invoice is documented in your digital ledger.',
      },
      {
        title: 'Dated Photo Inspection Reports',
        detail: 'See the exact physical condition of your building from abroad with routine photographic inspection uploads.',
      },
      {
        title: 'Direct Bank Payouts & Multi-Currency Planning',
        detail: 'Track projected returns in NGN, GBP, USD, or CAD and receive 90% net rent within 24–48 hours of collection.',
      },
    ],
  },
};

export default function LocationSeoPage({ locationKey = 'lagos', onOpenContact }) {
  const data = LOCATION_PAGES[locationKey] || LOCATION_PAGES.lagos;

  useEffect(() => {
    applyRouteSeo({
      title: data.seoTitle,
      description: data.seoDescription,
      path: data.path,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: data.badge, path: data.path },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: data.h1,
        serviceType: 'Property Management & Facility Maintenance',
        provider: {
          '@type': 'RealEstateAgent',
          name: 'Royal Haven Realty & Property Managers Ltd.',
          url: 'https://www.royalhaven.com.ng',
        },
        areaServed: data.areas,
        description: data.seoDescription,
      },
    });
  }, [data]);

  const handleLink = (e, path) => {
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <div className="bg-[#F5F5F7] text-[#1D1D1F]">
      <div className="bg-white border-b border-black/[0.07] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-950"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </a>
          <span className="text-sm font-medium text-[#8A6218]">{data.badge}</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-12 sm:py-20 bg-white border-b border-black/[0.07]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1D1D1F] tracking-[-0.025em] leading-[1.08] [text-wrap:balance]">
            {data.h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl [text-wrap:pretty]">
            {data.lead}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenContact && onOpenContact({ service: 'Full Property Management', location: data.badge })}
              className="min-h-[48px] px-7 py-3 rounded-full bg-[#8A6218] hover:bg-[#724F12] text-white text-[15px] font-medium apple-press inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Request management proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="/calculator"
              onClick={(e) => handleLink(e, '/calculator')}
              className="min-h-[48px] px-7 py-3 rounded-full bg-[#F5F5F7] hover:bg-slate-200/80 border border-black/[0.06] text-[#1D1D1F] text-[15px] font-medium apple-press inline-flex items-center justify-center gap-2"
            >
              <Calculator className="w-4 h-4 text-[#8A6218]" />
              <span>Calculate 90% net payout</span>
            </a>
          </div>
        </div>
      </section>

      {/* Core Highlights */}
      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="apple-panel overflow-hidden grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/[0.07]">
            {data.highlights.map((item) => (
              <div key={item.title} className="p-6 sm:p-7 space-y-2.5">
                <ShieldCheck className="w-5 h-5 text-[#8A6218]" strokeWidth={1.75} />
                <h2 className="font-serif text-xl font-semibold text-[#1D1D1F]">
                  {item.title}
                </h2>
                <p className="text-[15px] text-slate-700 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Neighborhoods / Areas Covered */}
          <div className="apple-panel p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#8A6218]" />
              <h2 className="font-serif text-2xl font-semibold text-[#1D1D1F]">
                Active Areas &amp; Coverage
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {data.areas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F5F5F7] text-sm font-medium text-slate-800"
                >
                  <Check className="w-4 h-4 text-[#8A6218] shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection onOpenContact={onOpenContact} />
    </div>
  );
}
