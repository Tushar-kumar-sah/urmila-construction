import React from 'react';
import { ArrowUpRight, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, HERO_DATA } from '../data/siteData';

export default function HeroSection({ onExploreProjects, onBookSiteVisit }) {
  return (
    <section id="top" className="bg-white pt-10 sm:pt-14 pb-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Headline Block (Purti Homes Aesthetic) */}
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8F6F1] border border-[#E2D8C7] text-[#6B2D2B] text-xs font-semibold tracking-wide uppercase mb-5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C4924A]" />
            {COMPANY_INFO.tagline}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[3.25rem] font-semibold text-[#1E1A18] leading-[1.18] tracking-tight">
            {HERO_DATA.headline}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#574F49] max-w-2xl leading-relaxed">
            {HERO_DATA.subcopy}
          </p>
        </div>

        {/* 2-Column Action + Inline Stats Row */}
        <div className="mt-8 sm:mt-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 pb-10 sm:pb-12">
          {/* Left CTAs */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={onExploreProjects}
              className="px-6 py-3 rounded border border-[#6B2D2B] text-[#6B2D2B] hover:bg-[#6B2D2B] hover:text-white font-semibold text-sm tracking-wide transition-all cursor-pointer"
            >
              {HERO_DATA.primaryCta}
            </button>

            <button
              type="button"
              onClick={() => onBookSiteVisit()}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B2D2B] hover:text-[#C4924A] transition-colors cursor-pointer group"
            >
              <span>{HERO_DATA.secondaryCta}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E1A18] hover:text-[#6B2D2B] transition-colors sm:border-l sm:border-[#E2D8C7] sm:pl-6"
            >
              <Phone className="w-4 h-4 text-[#C4924A]" />
              {COMPANY_INFO.phoneDisplay}
            </a>
          </div>

          {/* Right Inline Counters */}
          <div className="grid grid-cols-3 gap-4 sm:gap-10 border-t lg:border-t-0 pt-6 lg:pt-0 border-[#EFEAE0]">
            {HERO_DATA.stats.map((stat) => (
              <div key={stat.label} className="text-left">
                <p className="font-serif text-2xl sm:text-4xl font-semibold text-[#1E1A18] tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#6B625B] font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Full-Width Architectural Showcase Image */}
        <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#EFEAE0]">
          <img
            src={HERO_DATA.bannerImage}
            alt="Urmila Constructions modern boutique residential project in Sonarpur, Kolkata"
            className="w-full h-[215px] sm:h-[390px] lg:h-[490px] object-cover object-center"
          />
          <div
            className="hidden sm:block absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <div className="max-sm:bg-[#542120] max-sm:bg-chevron-lines-subtle sm:absolute sm:bottom-0 sm:inset-x-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="text-white">
              <p className="flex items-start gap-1.5 text-[11px] sm:text-xs uppercase tracking-widest text-[#DFB678] font-semibold leading-relaxed">
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>Sonarpur • Missionpally • R.K. Pally • Baikunthpur — Kolkata 700 150</span>
              </p>
              <p className="mt-1.5 font-serif text-lg sm:text-2xl font-medium leading-snug">
                Ongoing, Completed &amp; Upcoming Projects in Sonarpur
              </p>
            </div>
            <button
              type="button"
              onClick={() => onBookSiteVisit()}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#C4924A] hover:bg-[#DFB678] text-[#1E1A18] font-bold text-xs sm:text-sm tracking-wide transition-colors shadow-lg cursor-pointer shrink-0"
            >
              Schedule Guided Site Visit
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
