import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, ShieldCheck, Quote, ArrowUpRight } from 'lucide-react';
import { QUALITY_PILLARS, TESTIMONIALS } from '../data/siteData';

export default function QualityAndTestimonials({ onExploreProjects }) {
  const [qualityIdx, setQualityIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const currentQuality = QUALITY_PILLARS[qualityIdx];
  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  const handlePrevTestimonial = () => {
    setTestimonialIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setTestimonialIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      {/* Brand Promise / Quality & Consistency Section */}
      <section id="quality" className="bg-white py-16 sm:py-20 border-t border-[#EFEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div>
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#C4924A]">
                Our Engineering Promise
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1E1A18] uppercase tracking-wide">
                Quality &amp; Consistency
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {QUALITY_PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setQualityIdx(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    idx === qualityIdx
                      ? 'bg-[#6B2D2B] text-white'
                      : 'bg-[#F8F6F1] text-[#5C544E] hover:bg-[#EFEAE0]'
                  }`}
                >
                  {idx === 0 ? 'On-Time Delivery' : 'Craftsmanship'}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden bg-mahogany-gold-gradient bg-chevron-lines-subtle text-white shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 space-y-5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-[#DFB678] text-[11px] font-bold tracking-[0.18em] uppercase">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {currentQuality.badge}
                </span>

                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug">
                  {currentQuality.headline}
                </h3>

                <p className="text-sm sm:text-base text-[#F5EFE6]/90 leading-relaxed">
                  {currentQuality.description}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/15">
                  <div>
                    <p className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#DFB678]">
                      {currentQuality.highlightStat}
                    </p>
                    <p className="text-xs text-white/80 mt-0.5">{currentQuality.highlightSub}</p>
                  </div>

                  <button
                    type="button"
                    onClick={onExploreProjects}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-[#DFB678] text-white hover:bg-[#DFB678] hover:text-[#1E1A18] text-xs font-bold tracking-wide transition-colors cursor-pointer"
                  >
                    <span>Explore Homes</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 h-64 sm:h-80 lg:h-[420px] relative">
                <img
                  src={currentQuality.image}
                  alt={currentQuality.headline}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-[#542120]/40 via-transparent to-transparent lg:block hidden"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Purti-Style Mahogany-to-Gold Gradient Homeowner Testimonials */}
      <section className="bg-mahogany-gold-gradient bg-chevron-lines-subtle text-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#DFB678]">
            Customer Testimonials
          </p>

          <div className="mt-6 relative px-2 sm:px-8">
            <Quote className="w-9 h-9 text-[#DFB678]/60 mx-auto mb-4" />
            <blockquote className="font-serif text-xl sm:text-2xl lg:text-3xl font-medium leading-relaxed text-white">
              “{currentTestimonial.quote}”
            </blockquote>

            <div className="mt-6 flex flex-col items-center">
              <div className="flex items-center gap-1 text-[#DFB678] mb-2">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-[#DFB678]" />
                ))}
              </div>
              <p className="font-semibold text-base text-white">{currentTestimonial.author}</p>
              <p className="text-xs sm:text-sm text-[#F3DFC1] mt-0.5">
                {currentTestimonial.project} • {currentTestimonial.tag}
              </p>
            </div>
          </div>

          {/* Circular Prev / Next Controls matching Purti Realty */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrevTestimonial}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#542120] flex items-center justify-center shadow-md transition-transform hover:scale-105 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5 px-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTestimonialIdx(idx)}
                  aria-label={`View testimonial ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === testimonialIdx ? 'w-6 bg-[#DFB678]' : 'w-2 bg-white/40'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleNextTestimonial}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#542120] flex items-center justify-center shadow-md transition-transform hover:scale-105 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
