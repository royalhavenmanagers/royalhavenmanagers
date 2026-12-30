import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { MapPin, BedDouble, Bath, Eye, X, MessageCircle, Calendar, ArrowRight } from 'lucide-react';
import { propertyStore } from '../data/propertyStore';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80';

export default function PropertySlider({ onOpenContact }) {
  const [properties, setProperties] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProperty, setSelectedProperty] = useState(null);

  useEffect(() => {
    setProperties(propertyStore.getProperties());

    propertyStore.fetchPropertiesAsync().then((cloudProps) => {
      if (cloudProps && Array.isArray(cloudProps)) {
        setProperties(cloudProps);
      }
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProperty(null);
      }
    };

    if (selectedProperty) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProperty]);

  // Empty-state onboarding showcase
  if (!properties || properties.length === 0) {
    return (
      <section id="portfolio" className="py-20 sm:py-28 bg-white text-slate-900 relative">
        <div id="properties" className="absolute -top-24 left-0 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 sm:p-12 lg:p-14 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight leading-tight [text-wrap:balance]">
                Managed Properties Portfolio
              </h2>

              <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-2xl [text-wrap:pretty]">
                We are currently onboarding residential and commercial properties across Lekki Phase 1, Ikoyi, Victoria Island, Ikeja GRA, and Abeokuta into our management register.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenContact && onOpenContact({ service: 'Full Property Management' })}
                  className="min-h-[44px] px-6 py-3 rounded-lg bg-[#8A6218] hover:bg-[#724F12] text-white font-medium text-sm sm:text-base transition-colors duration-200 inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
                >
                  <span>Onboard Your Property</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#calculator"
                  className="min-h-[44px] px-6 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 hover:border-slate-500 font-medium text-sm sm:text-base transition-colors duration-200 inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
                >
                  Calculate Rental Yield
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3.5">
              <div className="bg-white p-5 rounded-xl border border-slate-200">
                <h3 className="font-serif text-lg font-semibold text-slate-900">90% Net Payout</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Prompt rent remittance transferred directly to your bank account.
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-200">
                <h3 className="font-serif text-lg font-semibold text-slate-900">Vetted Tenants</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Verified identification, income records, and solvent guarantors.
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-200">
                <h3 className="font-serif text-lg font-semibold text-slate-900">24/7 Owner Portal</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Digital rent statements and dated photographic inspection reports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const dynamicCategories = ['All', ...new Set(properties.map((p) => p.propertyType).filter(Boolean))];

  const filteredProperties =
    activeCategory === 'All'
      ? properties
      : properties.filter((p) => p.propertyType?.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-white text-slate-900 relative">
      <div id="properties" className="absolute -top-24 left-0 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-slate-200 gap-6">
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight leading-tight [text-wrap:balance]">
              Featured Properties
            </h2>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Managed residences, commercial spaces, and developments under Royal Haven oversight.
            </p>
          </div>

          {dynamicCategories.length > 2 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter properties by type">
              {dynamicCategories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`min-h-[40px] px-4 py-2 text-sm font-medium rounded-lg border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 ${
                      isActive
                        ? 'bg-[#8A6218] border-[#8A6218] text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Swiper Slider */}
        <div className="relative pb-10">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1.4 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            navigation
            pagination={{ clickable: true, dynamicBullets: true }}
            autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            className="rounded-xl !pb-14"
          >
            {filteredProperties.map((prop) => (
              <SwiperSlide key={prop.id} className="h-auto">
                <article
                  onClick={() => setSelectedProperty(prop)}
                  className="bg-white rounded-xl overflow-hidden h-full flex flex-col justify-between border border-slate-200 hover:border-slate-300 group cursor-pointer transition-colors duration-200"
                >
                  <div>
                    {/* Property Image */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <img
                        src={prop.coverImage || FALLBACK_IMAGE}
                        alt={prop.title}
                        width="800"
                        height="500"
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                        <span className="bg-slate-900/85 text-white px-2.5 py-1 rounded-md text-xs font-medium">
                          {prop.status}
                        </span>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                        <span className="font-medium text-slate-700">{prop.propertyType}</span>
                        <span>{prop.listingType}</span>
                      </div>

                      <h3 className="font-serif text-xl font-semibold text-slate-900 leading-snug line-clamp-2">
                        {prop.title}
                      </h3>

                      <div className="flex items-center text-sm text-slate-600">
                        <MapPin className="w-4 h-4 mr-1.5 shrink-0 text-slate-500" strokeWidth={1.75} />
                        <span className="truncate">{prop.location}</span>
                      </div>

                      <div className="pt-1 font-serif text-xl font-semibold text-slate-900 tabular-nums">
                        {prop.price}
                      </div>

                      {(prop.bedrooms > 0 || prop.bathrooms > 0) && (
                        <div className="flex items-center gap-5 pt-2 text-sm text-slate-600 tabular-nums">
                          {prop.bedrooms > 0 && (
                            <span className="flex items-center gap-1.5">
                              <BedDouble className="w-4 h-4 text-slate-500" strokeWidth={1.75} />
                              <span>
                                {prop.bedrooms} {prop.bedrooms === 1 ? 'Bed' : 'Beds'}
                              </span>
                            </span>
                          )}
                          {prop.bathrooms > 0 && (
                            <span className="flex items-center gap-1.5">
                              <Bath className="w-4 h-4 text-slate-500" strokeWidth={1.75} />
                              <span>
                                {prop.bathrooms} {prop.bathrooms === 1 ? 'Bath' : 'Baths'}
                              </span>
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-6 pb-6 pt-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProperty(prop);
                      }}
                      className="w-full min-h-[44px] py-2.5 px-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium hover:border-[#8A6218] hover:text-[#8A6218] transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2"
                    >
                      <Eye className="w-4 h-4" strokeWidth={1.75} />
                      <span>View Full Details</span>
                    </button>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Property Details Modal */}
      {selectedProperty &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="property-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedProperty(null);
              }
            }}
            className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6 md:p-8 bg-slate-950/75 overflow-y-auto"
            style={{ isolation: 'isolate' }}
          >
            <div className="relative w-full max-w-5xl bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col lg:flex-row">
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProperty(null)}
                aria-label="Close property modal"
                className="absolute top-4 right-4 z-50 min-h-[44px] min-w-[44px] px-3 text-slate-700 hover:text-slate-950 bg-white hover:bg-slate-50 rounded-lg transition-colors duration-200 border border-slate-300 cursor-pointer flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218]"
              >
                <X className="w-4 h-4" />
                <span className="text-xs font-medium hidden sm:inline">Close</span>
              </button>

              {/* Left Column: Dark Architectural Summary */}
              <div className="lg:w-5/12 bg-slate-900 text-slate-50 p-6 sm:p-8 flex flex-col justify-between shrink-0 border-b lg:border-b-0 lg:border-r border-slate-800">
                <div className="space-y-5">
                  <div className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-800 bg-slate-950 relative">
                    <img
                      src={selectedProperty.coverImage || FALLBACK_IMAGE}
                      alt={selectedProperty.title}
                      width="800"
                      height="500"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-slate-900/90 text-white border border-slate-700 px-2.5 py-1 rounded-md text-xs font-medium">
                      {selectedProperty.status}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs text-slate-400 block">
                      {selectedProperty.propertyType} ({selectedProperty.listingType})
                    </span>
                    <span className="text-2xl sm:text-3xl font-serif font-semibold text-[#E5C17B] tabular-nums block">
                      {selectedProperty.price}
                    </span>
                  </div>

                  {(selectedProperty.bedrooms > 0 || selectedProperty.bathrooms > 0) && (
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800 tabular-nums">
                      {selectedProperty.bedrooms > 0 ? (
                        <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/70">
                          <span className="text-xs text-slate-400 block">Bedrooms</span>
                          <span className="text-sm font-medium text-white flex items-center gap-1.5 mt-0.5">
                            <BedDouble className="w-4 h-4 text-slate-300" strokeWidth={1.75} />
                            {selectedProperty.bedrooms} {selectedProperty.bedrooms === 1 ? 'Bed' : 'Beds'}
                          </span>
                        </div>
                      ) : (
                        <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/70 text-slate-300 text-xs flex items-center">
                          <span>Commercial / Open</span>
                        </div>
                      )}

                      {selectedProperty.bathrooms > 0 && (
                        <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/70">
                          <span className="text-xs text-slate-400 block">Bathrooms</span>
                          <span className="text-sm font-medium text-white flex items-center gap-1.5 mt-0.5">
                            <Bath className="w-4 h-4 text-slate-300" strokeWidth={1.75} />
                            {selectedProperty.bathrooms} {selectedProperty.bathrooms === 1 ? 'Bath' : 'Baths'}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="bg-slate-800/80 p-3.5 rounded-lg border border-slate-700/70 flex items-start gap-2.5 text-sm text-slate-200">
                    <MapPin className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" strokeWidth={1.75} />
                    <div>
                      <span className="text-xs text-slate-400 block">Location</span>
                      <span>{selectedProperty.location}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProperty(null);
                      onOpenContact && onOpenContact();
                    }}
                    className="w-full min-h-[44px] py-3 px-4 rounded-lg text-sm font-medium bg-[#8A6218] hover:bg-[#724F12] text-white transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C17B]"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Inspection</span>
                  </button>

                  <a
                    href={`https://wa.me/2348153785297?text=Hello%20Royal%20Haven%2C%20I%20am%20interested%20in%20inquiring%20about%3A%20${encodeURIComponent(selectedProperty.title)}%20located%20at%20${encodeURIComponent(selectedProperty.location)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] py-3 px-4 rounded-lg text-sm font-medium bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white transition-colors duration-200 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Narrative */}
              <div className="lg:w-7/12 p-6 sm:p-10 flex flex-col justify-between overflow-y-auto max-h-[85vh] overscroll-contain">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center text-sm text-slate-600 mb-2">
                      <MapPin className="w-4 h-4 mr-1.5 text-slate-500" strokeWidth={1.75} />
                      <span>{selectedProperty.location}</span>
                    </div>
                    <h2
                      id="property-modal-title"
                      className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 leading-snug pr-16"
                    >
                      {selectedProperty.title}
                    </h2>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-serif text-lg font-semibold text-slate-900 border-b border-slate-200 pb-2">
                      Property Overview &amp; Key Features
                    </h3>
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                      {selectedProperty.description ||
                        'Management details, property condition reports, and viewing arrangements are handled directly by Royal Haven Realty & Property Managers Ltd.'}
                    </p>
                  </div>

                  <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-sm text-slate-700 space-y-1.5">
                    <h4 className="font-semibold text-slate-900">Royal Haven Verified Listing</h4>
                    <p className="leading-relaxed">
                      Every listing under our care undergoes title verification, tenant vetting, and scheduled physical inspections to protect landlord and tenant interests.
                    </p>
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-slate-200 flex items-center justify-between gap-4">
                  <div className="text-left">
                    <span className="text-xs text-slate-600 block">Managed by</span>
                    <span className="text-sm font-medium text-slate-900">
                      Royal Haven Realty &amp; Property Managers Ltd.
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProperty(null)}
                    className="min-h-[44px] px-5 py-2.5 text-sm font-medium rounded-lg text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
