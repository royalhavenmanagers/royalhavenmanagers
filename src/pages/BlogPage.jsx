import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import BlogSection from '../components/BlogSection';
import { applyRouteSeo, navigateTo } from '../utils/seo';

export default function BlogPage({ onOpenContact }) {
  useEffect(() => {
    applyRouteSeo({
      title: 'Nigeria Property Management Journal & Landlord Guides | Royal Haven',
      description:
        'Read practical guides on tenant screening, maximizing rental yield, estate surveying, and landlord asset protection across Lagos and Ogun State, Nigeria.',
      path: '/blog',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Journal & Insights', path: '/blog' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Royal Haven Journal & Insights',
        url: 'https://www.royalhaven.com.ng/blog',
        publisher: {
          '@type': 'Organization',
          name: 'Royal Haven Realty & Property Managers Ltd.',
          url: 'https://www.royalhaven.com.ng',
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
          <span className="text-xs text-slate-600">Journal &amp; Landlord Guides</span>
        </div>
      </div>

      <BlogSection onOpenContact={onOpenContact} />
    </div>
  );
}
