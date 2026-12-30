import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, Menu, X, ChevronRight, Lock, Download } from 'lucide-react';
import { companyData } from '../data/companyData';
import { navigateTo } from '../utils/seo';

export default function Navbar({ onOpenContact, currentPage = 'home' }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryCorridor =
    companyData.office?.primaryCorridor || 'Lagos & Ogun State';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/', page: 'home' },
    { name: 'Services', href: '/services', page: 'services' },
    { name: 'Calculator', href: '/calculator', page: 'calculator' },
    { name: 'About', href: '/about', page: 'about' },
    { name: 'Journal', href: '/blog', page: 'blog' },
    { name: 'Contact', href: '#contact', page: null },
  ];

  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      setMobileMenuOpen(false);
      return;
    }
    e.preventDefault();
    setMobileMenuOpen(false);
    navigateTo(href);
  };

  return (
    <>
      {/* Direct contact utility strip */}
      <div className="hidden md:block bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 min-w-0">
            <span className="font-medium text-slate-900 truncate">
              {companyData.name}
            </span>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <span className="truncate">{primaryCorridor}</span>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <a
              href={`tel:${companyData.phones[0]}`}
              className="inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-900 transition-colors tabular-nums-lining"
            >
              <Phone className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              <span>{companyData.formattedPhones[0]}</span>
            </a>
            <a
              href={`mailto:${companyData.email}`}
              className="inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-900 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              <span>{companyData.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky Apple Liquid Glass header */}
      <header
        className={`sticky top-0 z-50 apple-glass-nav ${isScrolled ? 'apple-glass-nav-scrolled' : ''
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          {/* Brand mark */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="flex items-center gap-3 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 rounded-md"
          >
            <img
              src="/images/logo-emblem.jpg"
              alt="Royal Haven emblem"
              width="44"
              height="44"
              className="h-11 w-11 object-contain rounded-lg border border-slate-200 shrink-0"
            />
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 leading-none">
                Royal Haven
              </span>
              <span className="text-xs text-slate-600 font-medium mt-1 leading-none">
                Realty &amp; Property Managers
              </span>
            </div>
          </a>

          {/* Primary navigation with fluid spring indicator */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 bg-black/[0.035] p-1 rounded-full border border-black/[0.05]">
            {navLinks.map((link) => {
              const isCurrent =
                link.page &&
                (currentPage === link.page || (link.page === 'blog' && currentPage === 'article'));
              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-4 py-1.5 rounded-full text-[15px] font-medium transition-colors duration-200 ${isCurrent ? 'text-slate-950' : 'text-slate-700 hover:text-slate-950'
                    }`}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)] -z-10"
                    />
                  )}
                  <span>{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Primary & secondary Liquid Glass actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#portal"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-medium text-slate-900 rounded-full liquid-glass-btn"
            >
              <Lock className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
              <span>Owner Portal</span>
            </a>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 text-sm font-medium text-white rounded-full liquid-glass-brass cursor-pointer"
            >
              <span>Book consultation</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-slate-300 text-slate-900 bg-white hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Accessible mobile drawer with Apple materialize motion */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 lg:hidden bg-white/95 backdrop-blur-xl flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-slate-200">
                <a
                  href="/"
                  onClick={(e) => handleNavClick(e, '/')}
                  className="flex items-center gap-3"
                >
                  <img
                    src="/images/logo-emblem.jpg"
                    alt="Royal Haven emblem"
                    width="40"
                    height="40"
                    className="h-10 w-10 object-contain rounded-lg border border-slate-200"
                  />
                  <span className="font-serif text-xl font-semibold text-slate-900">
                    Royal Haven
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-slate-300 text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col mt-4 divide-y divide-slate-100">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="min-h-[48px] py-3 text-base font-medium text-slate-900 hover:text-brass transition-colors flex items-center justify-between"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  </a>
                ))}

                <a
                  href="#portal"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[48px] py-3 text-base font-medium text-slate-900 hover:text-brass transition-colors flex items-center gap-2"
                >
                  <Lock className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
                  <span>Property Owner Portal</span>
                </a>

                <a
                  href={companyData.brochureUrl || '/royal-haven-company-profile.pdf'}
                  download
                  className="min-h-[48px] py-3 text-sm font-medium text-slate-700 hover:text-brass transition-colors flex items-center gap-2"
                >
                  <Download className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                  <span>Download company profile (PDF)</span>
                </a>
              </nav>
            </div>

            <div className="space-y-3 pt-6 border-t border-slate-200">
              <a
                href={`tel:${companyData.phones[0]}`}
                className="flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 rounded-lg border border-slate-300 text-slate-900 text-sm font-medium hover:border-slate-900 transition-colors tabular-nums-lining"
              >
                <Phone className="w-4 h-4 text-slate-600" aria-hidden="true" />
                <span>Call {companyData.formattedPhones[0]}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full min-h-[48px] px-4 py-3 text-center text-sm font-medium rounded-xl text-white bg-brass hover:bg-brass-hover apple-press cursor-pointer"
              >
                Book consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
