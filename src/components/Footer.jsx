import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  ArrowUp,
  Clock,
  ExternalLink,
  Lock,
  Download,
} from 'lucide-react';
import { companyData } from '../data/companyData';
import { navigateTo } from '../utils/seo';

export default function Footer({ onOpenContact }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLink = (e, path) => {
    e.preventDefault();
    navigateTo(path);
  };

  const office = companyData.office || {};
  const primaryCorridor =
    office.primaryCorridor ||
    'Lekki Peninsula, Victoria Island, Ikoyi & Ikeja GRA, Lagos State';
  const secondaryCorridor =
    office.ogunCoverage ||
    office.secondaryCorridor ||
    'Abeokuta, Sagamu, Mowe & surrounding Ogun State environs';
  const officeAddress =
    office.address || 'Lagos State & Ogun State Environs, Nigeria';
  const officeHours =
    office.hours || 'Monday to Saturday, 8:00 AM – 6:00 PM WAT';
  const mapQuery = office.mapQuery || 'Lekki+Phase+1,+Lagos,+Nigeria';
  const mapEmbedUrl =
    office.mapEmbedUrl ||
    `https://maps.google.com/maps?q=${mapQuery}&t=&z=12&ie=UTF8&iwloc=&output=embed`;
  const mapLinkUrl =
    office.mapDirectionsUrl ||
    office.mapLinkUrl ||
    `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  const appleMapsUrl = office.appleMapsUrl || '';

  return (
    <footer
      id="contact"
      className="bg-slate-900 border-t border-slate-800 pt-12 pb-10 sm:pt-16 sm:pb-12 text-slate-200 text-[15px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        {/* Operational coverage & map block */}
        <div className="bg-navy-900 border border-slate-800 rounded-xl p-5 sm:p-8">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-50 tracking-tight">
                Operational hub &amp; coverage
              </h2>

              <dl className="space-y-3.5 text-sm sm:text-[15px] leading-relaxed">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E5C17B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-slate-50">Head office</dt>
                    <dd className="text-slate-300 mt-0.5">
                      <address className="not-italic">{officeAddress}</address>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-slate-50">Primary Lagos corridor</dt>
                    <dd className="text-slate-300 mt-0.5">{primaryCorridor}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-slate-50">Ogun State coverage</dt>
                    <dd className="text-slate-300 mt-0.5">{secondaryCorridor}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-slate-50">Consultation hours</dt>
                    <dd className="text-slate-300 mt-0.5">{officeHours}</dd>
                  </div>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-brass hover:bg-brass-hover text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Schedule site inspection
                </button>

                <a
                  href={mapLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-700 text-slate-100 hover:border-slate-500 hover:text-white text-sm font-medium transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                {appleMapsUrl && (
                  <a
                    href={appleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-700 text-slate-100 hover:border-slate-500 hover:text-white text-sm font-medium transition-colors"
                  >
                    <span>Open in Apple Maps</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 h-48 sm:h-72 lg:h-80 w-full rounded-lg overflow-hidden border border-slate-700 bg-slate-800">
              <iframe
                title="Royal Haven management coverage map"
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

        {/* Main footer columns */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          {/* Brand & social channels */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src="/images/logo-emblem.jpg"
                alt="Royal Haven emblem"
                width="44"
                height="44"
                className="h-11 w-11 object-contain rounded-lg border border-slate-700"
              />
              <div className="flex flex-col">
                <span className="font-serif text-xl font-semibold text-slate-50 leading-none">
                  Royal Haven
                </span>
                <span className="text-xs text-slate-400 mt-1">
                  Realty &amp; Property Managers Ltd.
                </span>
              </div>
            </a>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Structured property management, tenant vetting, facility upkeep, and transparent rent remittance for local and diaspora landlords.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={companyData.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Royal Haven on Instagram"
                className="w-11 h-11 rounded-lg bg-navy-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              <a
                href={companyData.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Royal Haven on TikTok"
                className="w-11 h-11 rounded-lg bg-navy-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.86 4.43V13a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-2.91-1.07 4.79 4.79 0 0 1-1.13-1.36h5V6.69z" />
                </svg>
              </a>

              <a
                href={companyData.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Royal Haven on X"
                className="w-11 h-11 rounded-lg bg-navy-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {companyData.socials.linkedin && (
                <a
                  href={companyData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Royal Haven on LinkedIn"
                  className="w-11 h-11 rounded-lg bg-navy-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Navigation links */}
          <div className="col-span-1 lg:col-span-3 space-y-3">
            <h3 className="font-serif text-base font-medium text-slate-50">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              <li><a href="/" onClick={(e) => handleLink(e, '/')} className="text-slate-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="/services" onClick={(e) => handleLink(e, '/services')} className="text-slate-300 hover:text-white transition-colors">Services</a></li>
              <li><a href="/calculator" onClick={(e) => handleLink(e, '/calculator')} className="text-slate-300 hover:text-white transition-colors">Income Calculator</a></li>
              <li><a href="/about" onClick={(e) => handleLink(e, '/about')} className="text-slate-300 hover:text-white transition-colors">About &amp; Leadership</a></li>
              <li><a href="/blog" onClick={(e) => handleLink(e, '/blog')} className="text-slate-300 hover:text-white transition-colors">Journal &amp; Insights</a></li>
              <li><a href="/property-management-lagos" onClick={(e) => handleLink(e, '/property-management-lagos')} className="text-slate-300 hover:text-white transition-colors">Lagos Managers</a></li>
              <li><a href="/property-management-ogun" onClick={(e) => handleLink(e, '/property-management-ogun')} className="text-slate-300 hover:text-white transition-colors">Ogun State Managers</a></li>
              <li><a href="/diaspora-landlords" onClick={(e) => handleLink(e, '/diaspora-landlords')} className="text-slate-300 hover:text-white transition-colors">Diaspora Landlords</a></li>
            </ul>
          </div>

          {/* Client resources */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <h3 className="font-serif text-base font-medium text-slate-50">
              Client &amp; Legal
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#portal"
                  className="inline-flex items-center gap-2 text-slate-100 hover:text-white font-medium transition-colors"
                >
                  <Lock className="w-4 h-4 text-brass-light shrink-0" aria-hidden="true" />
                  <span>Owner Portal</span>
                </a>
              </li>
              <li>
                <a
                  href={companyData.brochureUrl || '/royal-haven-company-profile.pdf'}
                  download
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <Download className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                  <span>Company Profile</span>
                </a>
              </li>
              <li>
                <a href="/privacy" onClick={(e) => handleLink(e, '/privacy')} className="text-slate-300 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" onClick={(e) => handleLink(e, '/terms')} className="text-slate-300 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="col-span-2 lg:col-span-3 space-y-3">
            <h3 className="font-serif text-base font-medium text-slate-50">
              Direct contact
            </h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-1" aria-hidden="true" />
                <span className="text-slate-200">{officeAddress}</span>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-slate-400 shrink-0 mt-1" aria-hidden="true" />
                <div className="flex flex-col gap-1 tabular-nums-lining">
                  <a
                    href={`tel:${companyData.phones[0]}`}
                    className="text-slate-100 hover:text-white transition-colors"
                  >
                    {companyData.formattedPhones[0]}
                  </a>
                  <a
                    href={`tel:${companyData.phones[1]}`}
                    className="text-slate-100 hover:text-white transition-colors"
                  >
                    {companyData.formattedPhones[1]}
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${companyData.email}`}
                  className="text-slate-200 hover:text-white transition-colors break-all"
                >
                  {companyData.email}
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                <span className="text-slate-300">www.{companyData.domain}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom legal & back-to-top bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-300 text-sm">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} {companyData.name} All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg bg-navy-900 border border-slate-700 text-slate-200 hover:text-white hover:border-slate-500 transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
