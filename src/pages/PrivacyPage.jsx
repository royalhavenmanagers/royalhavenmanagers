import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { companyData } from '../data/companyData';
import { applyRouteSeo, navigateTo } from '../utils/seo';

export default function PrivacyPage() {
  useEffect(() => {
    applyRouteSeo({
      title: 'Privacy Policy | Royal Haven Realty & Property Managers Ltd.',
      description:
        'How Royal Haven Realty & Property Managers Ltd. collects, uses, and protects landlord, tenant, and website inquiry data under the Nigeria Data Protection Act (NDPA).',
      path: '/privacy',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy' },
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
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Effective Date: December 30, 2026 — {companyData.name}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-slate-900">1. Information We Collect</h2>
            <p>
              When you request a property management consultation, use our Owner Portal, or contact us, we may collect your name, email address, phone number, property location, and—for onboarded landlords—settlement bank details and property documentation necessary to execute management agreements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-slate-900">2. How We Use Your Data</h2>
            <p>
              We use your information strictly to respond to inquiries, perform tenant screening and property inspections, process rent remittances, provide digital portal access, and comply with Nigerian legal and regulatory obligations under the Nigeria Data Protection Act (NDPA).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-slate-900">3. Data Storage &amp; Security</h2>
            <p>
              Client records, inspection photos, and financial statements are stored using encrypted cloud infrastructure with role-based Row Level Security (RLS) so property owners can only access records belonging to their assigned properties. We never sell or rent your personal data to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-slate-900">4. Your Rights &amp; Contact</h2>
            <p>
              You may request access, correction, or deletion of your personal data at any time by emailing{' '}
              <a href={`mailto:${companyData.email}`} className="text-[#8A6218] underline">
                {companyData.email}
              </a>{' '}
              or calling {companyData.formattedPhones[0]}.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
