import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calculator, Building2, UserCheck, Wrench, FileText, Clock, MapPin } from 'lucide-react';
import Hero from '../components/Hero';
import PropertySlider from '../components/PropertySlider';
import Testimonials from '../components/Testimonials';
import PartnersSection from '../components/PartnersSection';
import FaqSection from '../components/FaqSection';
import { companyData } from '../data/companyData';
import { blogStore } from '../data/blogStore';
import { applyRouteSeo, navigateTo } from '../utils/seo';

const CORE_SERVICES = [
  {
    icon: Building2,
    title: 'Property Management',
    summary: 'Full day-to-day oversight, scheduled reporting, and 90% net rent remittance.',
  },
  {
    icon: UserCheck,
    title: 'Tenant Screening',
    summary: 'ID, employment, bank statement, and solvent guarantor verification.',
  },
  {
    icon: Wrench,
    title: 'Facility Maintenance',
    summary: 'Preventative upkeep and vetted artisan supervision with transparent quotes.',
  },
  {
    icon: FileText,
    title: 'Legal Documentation',
    summary: 'Tenancy agreements, compliance records, and title verification.',
  },
];

export default function HomePage({ onOpenContact }) {
  const [recentPosts, setRecentPosts] = useState([]);
  const ceo = companyData.leadership[0];

  useEffect(() => {
    applyRouteSeo({
      title: 'Royal Haven Realty & Property Managers Ltd. | Property Management Lagos & Ogun State',
      description:
        'Hands-free property management in Lagos and Ogun State. 90% net rent remitted within 24–48 hours, vetted tenants, photo-verified inspections, and 24/7 landlord portal access.',
      path: '/',
    });

    setRecentPosts(blogStore.getPublishedPosts().slice(0, 3));
    blogStore.fetchPostsAsync().then((all) => {
      if (Array.isArray(all) && all.length > 0) {
        setRecentPosts(all.filter((p) => p.status === 'published').slice(0, 3));
      }
    });
  }, []);

  const handleLink = (e, path) => {
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <>
      {/* 1. Editorial Hero */}
      <Hero onOpenContact={onOpenContact} />

      {/* 2. Core 4 Services Snapshot (Apple unified white panel with hairline dividers) */}
      <section className="py-12 sm:py-16 bg-[#F5F5F7] text-[#1D1D1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 sm:mb-9">
            <div>
              <h2 className="font-serif text-[1.75rem] sm:text-4xl font-semibold text-[#1D1D1F] tracking-[-0.02em]">
                Core Management Services
              </h2>
              <p className="text-base text-slate-600 mt-1.5 [text-wrap:pretty]">
                Structured stewardship for residential and commercial landlords.
              </p>
            </div>
            <a
              href="/services"
              onClick={(e) => handleLink(e, '/services')}
              className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#8A6218] hover:text-[#724F12] transition-colors shrink-0"
            >
              <span>View all 8 services</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="apple-panel overflow-hidden grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/[0.07]"
          >
            {CORE_SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <a
                  key={svc.title}
                  href="/services"
                  onClick={(e) => handleLink(e, '/services')}
                  className="p-6 sm:p-7 hover:bg-[#FBFBFD] transition-colors space-y-3 block group"
                >
                  <Icon className="w-5 h-5 text-slate-700 group-hover:text-[#8A6218] transition-colors" strokeWidth={1.75} />
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#1D1D1F] leading-snug">
                    {svc.title}
                  </h3>
                  <p className="text-[15px] text-slate-600 leading-relaxed">
                    {svc.summary}
                  </p>
                </a>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 3. Animated Dark Mesh Rental Income Calculator Callout Band */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="animated-dark-mesh text-slate-50 rounded-[22px] p-6 sm:p-8 lg:p-10 shadow-[0_16px_44px_rgba(15,23,42,0.2)] flex flex-col md:flex-row md:items-center justify-between gap-6 border border-white/10"
          >
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#E5C17B]">
                <Calculator className="w-4 h-4" />
                <span>Landlord Income Estimator (NGN, USD, GBP, CAD)</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white tracking-[-0.02em]">
                Calculate your 90% net rental payout in 30 seconds.
              </h2>
              <p className="text-base text-slate-200 leading-relaxed">
                Model your annual and monthly remittance under our flat 10% management fee — with zero hidden charges.
              </p>
            </div>

            <a
              href="/calculator"
              onClick={(e) => handleLink(e, '/calculator')}
              className="w-full md:w-auto min-h-[48px] px-7 py-3 rounded-full bg-[#8A6218] hover:bg-[#724F12] text-white text-[15px] font-medium apple-press inline-flex items-center justify-center gap-2 shrink-0 shadow-[0_6px_20px_rgba(138,98,24,0.35)]"
            >
              <span>Open Income Calculator</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Local SEO Coverage Strip: Lagos, Ogun State & Diaspora */}
          <div className="mt-6 grid sm:grid-cols-3 gap-3 sm:gap-4">
            {[
              {
                href: '/property-management-lagos',
                title: 'Lagos Property Managers',
                desc: 'Lekki, Ikoyi, VI, Ikeja GRA, Magodo & Ajah',
              },
              {
                href: '/property-management-ogun',
                title: 'Ogun State Managers',
                desc: 'Abeokuta, Arepo, Mowe, Ibafo, Sagamu & Ota',
              },
              {
                href: '/diaspora-landlords',
                title: 'Diaspora Landlords',
                desc: 'UK, USA & Canada remote stewardship + 24/7 Portal',
              },
            ].map((loc) => (
              <a
                key={loc.href}
                href={loc.href}
                onClick={(e) => handleLink(e, loc.href)}
                className="apple-card p-4 sm:p-5 flex items-center justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-base font-serif font-semibold text-[#1D1D1F] group-hover:text-[#8A6218] transition-colors">
                    <MapPin className="w-4 h-4 text-[#8A6218] shrink-0" />
                    <span className="truncate">{loc.title}</span>
                  </div>
                  <p className="text-sm text-slate-600 mt-0.5 line-clamp-1">{loc.desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#8A6218] group-hover:translate-x-0.5 transition-all shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Managed Portfolio */}
      <PropertySlider onOpenContact={onOpenContact} />

      {/* 5. Compact Executive Leadership Trust Strip */}
      <section className="py-10 sm:py-14 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="apple-panel p-5 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-[14px] overflow-hidden border border-black/[0.07] bg-[#F5F5F7] shrink-0">
                <img
                  src={ceo.images[0]}
                  alt={ceo.name}
                  width="192"
                  height="224"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="space-y-1.5">
                <p className="font-serif text-xl sm:text-2xl font-semibold text-[#1D1D1F] leading-snug">
                  {ceo.name}
                </p>
                <p className="text-sm font-medium text-slate-600">{ceo.title}</p>
                <p className="font-serif italic text-base sm:text-lg text-slate-800 max-w-xl leading-snug pt-0.5">
                  &ldquo;{ceo.quote}&rdquo;
                </p>
              </div>
            </div>

            <a
              href="/about"
              onClick={(e) => handleLink(e, '/about')}
              className="w-full md:w-auto min-h-[44px] px-6 py-2.5 rounded-full bg-[#F5F5F7] hover:bg-slate-200/80 border border-black/[0.06] text-[#1D1D1F] text-sm font-medium apple-press inline-flex items-center justify-center gap-2 shrink-0"
            >
              <span>About Royal Haven</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 6. Testimonials & Partners */}
      <Testimonials />
      <PartnersSection />

      {/* 7. Compact Journal Preview Strip (3 Latest Articles -> /article/:slug & /blog) */}
      {recentPosts.length > 0 && (
        <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200 text-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 sm:mb-9">
              <div>
                <h2 className="font-serif text-[1.75rem] sm:text-4xl font-semibold text-slate-900 tracking-tight">
                  Landlord Guides &amp; Market Notes
                </h2>
                <p className="text-base text-slate-600 mt-1.5">
                  Practical insights on tenant screening, rental yield, and property law in Nigeria.
                </p>
              </div>
              <a
                href="/blog"
                onClick={(e) => handleLink(e, '/blog')}
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#8A6218] hover:text-[#724F12] transition-colors shrink-0"
              >
                <span>View all articles</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
              {recentPosts.map((post) => {
                const articleHref = `/article/${encodeURIComponent(post.slug || post.id)}`;
                return (
                  <a
                    key={post.id}
                    href={articleHref}
                    onClick={(e) => handleLink(e, articleHref)}
                    className="apple-card p-5 sm:p-6 flex flex-col justify-between gap-4 group"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-sm text-slate-600">
                        <span className="font-medium text-[#8A6218]">{post.category}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {post.readTime || '4 min read'}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-slate-900 group-hover:text-[#8A6218] transition-colors leading-snug line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-[15px] text-slate-700 leading-relaxed line-clamp-2">
                        {post.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-900 group-hover:text-[#8A6218]">
                      <span>Read article</span>
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 8. Visible FAQ Accordion (matches FAQPage JSON-LD for Google & AI Search) */}
      <FaqSection onOpenContact={onOpenContact} />
    </>
  );
}
