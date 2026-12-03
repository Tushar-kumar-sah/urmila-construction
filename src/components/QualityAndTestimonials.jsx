import React, { useState } from 'react';
import { ShieldCheck, ArrowUpRight } from 'lucide-react';
import { QUALITY_PILLARS } from '../data/siteData';

export default function QualityAndTestimonials({ onExploreProjects }) {
  const [qualityIdx, setQualityIdx] = useState(0);
  const currentQuality = QUALITY_PILLARS[qualityIdx];

  return (
    <section id="quality" className="bg-white py-16 sm:py-20 border-t border-[#EFEAE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#C4924A]">
              Our Commitment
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
                {idx === 0 ? 'Construction Promise' : 'Open Site Visits'}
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
                  <span>Explore Projects</span>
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
  );
}
