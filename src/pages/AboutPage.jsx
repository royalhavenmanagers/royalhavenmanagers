import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import About from '../components/About';
import Leadership from '../components/Leadership';
import WhyChooseUs from '../components/WhyChooseUs';
import PartnersSection from '../components/PartnersSection';
import { applyRouteSeo, navigateTo } from '../utils/seo';

export default function AboutPage({ onOpenContact }) {
  useEffect(() => {
    applyRouteSeo({
      title: 'About Royal Haven & Executive Leadership | Property Managers Nigeria',
      description:
        'Learn about Royal Haven Realty & Property Managers Ltd., our mission, core values, and Managing Director Ibrahim Ridwan Olasunkanmi serving Lagos and Ogun State.',
      path: '/about',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Royal Haven Realty & Property Managers Ltd.',
        url: 'https://www.royalhaven.com.ng/about',
        mainEntity: {
          '@type': 'RealEstateAgent',
          name: 'Royal Haven Realty & Property Managers Ltd.',
          founder: {
            '@type': 'Person',
            name: 'Ibrahim Ridwan Olasunkanmi',
            jobTitle: 'CEO & Managing Director',
          },
        },
      },
    });
  }, []);

  return (
    <div>
      <div className="bg-white border-b border-slate-200 py-4">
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
          <span className="text-xs text-slate-600">Company &amp; Leadership</span>
        </div>
      </div>

      <About />
      <Leadership onOpenContact={onOpenContact} />
      <WhyChooseUs onOpenContact={onOpenContact} />
      <PartnersSection />
    </div>
  );
}
