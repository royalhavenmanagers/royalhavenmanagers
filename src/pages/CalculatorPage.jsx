import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import LandlordCalculator from '../components/LandlordCalculator';
import FaqSection from '../components/FaqSection';
import { applyRouteSeo, navigateTo } from '../utils/seo';

export default function CalculatorPage({ onOpenContact }) {
  useEffect(() => {
    applyRouteSeo({
      title: 'Nigeria Landlord Rental Income Calculator (NGN, USD, GBP, CAD) | Royal Haven',
      description:
        'Calculate your exact 90% net rental income and monthly payout in Nigeria under Royal Haven’s flat 10% property management fee. Supports NGN, USD, GBP, and CAD.',
      path: '/calculator',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Income Calculator', path: '/calculator' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Royal Haven Landlord Rental Income Calculator',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Any',
        url: 'https://www.royalhaven.com.ng/calculator',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'NGN',
        },
        description:
          'Interactive calculator estimating 90% net landlord rental payout and 10% management fee across NGN, USD, GBP, and CAD for properties in Lagos and Ogun State.',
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
          <span className="text-xs text-slate-600">Free Landlord Tool</span>
        </div>
      </div>

      <LandlordCalculator onOpenContact={onOpenContact} />
      <FaqSection onOpenContact={onOpenContact} />
    </div>
  );
}
