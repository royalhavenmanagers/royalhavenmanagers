import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import Services from '../components/Services';
import FaqSection from '../components/FaqSection';
import { companyData } from '../data/companyData';
import { applyRouteSeo, navigateTo } from '../utils/seo';

export default function ServicesPage({ onOpenContact }) {
  useEffect(() => {
    applyRouteSeo({
      title: 'Property Management Services in Lagos & Ogun State | Royal Haven',
      description:
        'Explore Royal Haven’s 8 property management services: tenant screening, facility maintenance, lettings & leasing, estate surveying, documentation, inspections, and advisory.',
      path: '/services',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: 'Property Management & Real Estate Services',
        provider: {
          '@type': 'RealEstateAgent',
          name: companyData.name,
          url: 'https://www.royalhaven.com.ng',
        },
        areaServed: ['Lagos State, Nigeria', 'Ogun State, Nigeria'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Royal Haven Property Management Services',
          itemListElement: companyData.services.map((s) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: s.title,
              description: s.description,
            },
          })),
        },
      },
    });
  }, []);

  return (
    <div>
      <div className="bg-slate-50 border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </a>
          <span className="text-xs text-slate-600">Lagos &amp; Ogun State</span>
        </div>
      </div>

      <Services onOpenContact={onOpenContact} />
      <FaqSection onOpenContact={onOpenContact} />
    </div>
  );
}
