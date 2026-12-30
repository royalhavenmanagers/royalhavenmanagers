import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Building, ChevronLeft, ChevronRight } from 'lucide-react';
import { companyData } from '../data/companyData';

export default function PartnersSection() {
  const swiperRef = useRef(null);

  // Duplicate list to ensure seamless infinite looping on all screen widths
  const sliderPartners = [...companyData.partners, ...companyData.partners];

  return (
    <section id="partners" className="py-12 sm:py-16 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Section Header with Navigation Controls */}
        <div className="flex items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight [text-wrap:balance]">
              Partners We Work With
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start md:self-end">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous partner"
              className="w-11 h-11 rounded-lg bg-white border border-slate-200 hover:border-slate-400 text-slate-700 hover:text-slate-900 flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next partner"
              className="w-11 h-11 rounded-lg bg-white border border-slate-200 hover:border-slate-400 text-slate-700 hover:text-slate-900 flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Swipeable & Auto-scrolling Swiper Carousel */}
        <div className="relative">
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1.25}
            loop={true}
            speed={800}
            autoplay={{
              delay: 2800,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              540: { slidesPerView: 2 },
              768: { slidesPerView: 3, spaceBetween: 24 },
              1024: { slidesPerView: 4, spaceBetween: 24 },
            }}
            className="partners-carousel !pb-10"
          >
            {sliderPartners.map((partner, idx) => (
              <SwiperSlide key={idx} className="h-auto">
                <div className="bg-slate-50 border border-slate-200 hover:border-slate-300 p-4 sm:p-5 rounded-xl flex flex-col items-center justify-between text-center gap-3 h-full transition-colors duration-200 cursor-grab active:cursor-grabbing">
                  <div className="w-full h-20 sm:h-28 rounded-lg bg-white p-3 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <Building className="w-10 h-10 text-slate-400" />
                    )}
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-serif font-semibold text-slate-900 text-base sm:text-lg leading-snug">
                      {partner.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-snug">
                      {partner.category}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
