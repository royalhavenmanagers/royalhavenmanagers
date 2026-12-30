import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { companyData } from '../data/companyData';
import { applyRouteSeo, navigateTo } from '../utils/seo';

export default function TermsPage() {
  useEffect(() => {
    applyRouteSeo({
      title: 'Terms of Service | Royal Haven Realty Nigeria',
      description:
        'Read the terms of service governing the Royal Haven Realty website, landlord rental income calculator, and 24/7 Property Owner Portal.',
      path: '/terms',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Terms of Service', path: '/terms' },
      ],
    });
  }, []);

  return (
    <section className="py-12 sm:py-20 bg-white text-slate-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </a>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
            Terms of Service
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Effective Date: December 30, 2026 — {companyData.name}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-slate-900">1. Website &amp; Calculator Estimates</h2>
            <p>
              Information and estimates provided on royalhaven.com.ng—including the Landlord Rental Income Calculator—are for illustrative planning purposes. Formal property management fees, remittance schedules, and scope of services are governed by a signed Property Management Agreement between the landlord and {companyData.name}.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-slate-900">2. Owner Portal Access</h2>
            <p>
              Portal credentials are issued exclusively to verified property owners and authorized staff. You are responsible for maintaining the confidentiality of your login credentials and notifying us promptly of any unauthorized access.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-slate-900">3. Governing Law</h2>
            <p>
              These terms are governed by the laws of the Federal Republic of Nigeria. For questions regarding these terms or formal agency agreements, contact us at{' '}
              <a href={`mailto:${companyData.email}`} className="text-[#8A6218] underline">
                {companyData.email}
              </a>.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
