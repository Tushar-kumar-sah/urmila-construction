import React from 'react';
import { Award, Building2, CheckCircle2, Phone, Quote, CalendarCheck, MapPin } from 'lucide-react';
import { COMPANY_INFO, FOUNDER_DATA } from '../data/siteData';

export default function AboutSection({ onBookSiteVisit }) {
  return (
    <section id="about" className="bg-white py-16 sm:py-22 border-t border-[#EFEAE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#EFEAE0]">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#C4924A]">
              About Us &amp; Leadership
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1E1A18] uppercase tracking-wide">
              Built on Quality &amp; Consistency
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5C544E] max-w-xl leading-relaxed">
            Headquartered at <span className="font-semibold text-[#1E1A18]">{COMPANY_INFO.fullAddress}</span>, delivering dependable residential buildings across Sonarpur.
          </p>
        </div>

        {/* Tier 1: Balanced 2-Column Founder Portrait & Story + Highlight Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Founder Portrait & Quote Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden bg-[#F8F6F1] border border-[#E5DCCD] shadow-lg flex flex-col">
              <div className="aspect-[4/4.3] bg-[#141821] overflow-hidden flex-1 flex items-center justify-center">
                <img
                  src={FOUNDER_DATA.image}
                  alt={`${FOUNDER_DATA.name} — ${FOUNDER_DATA.title}`}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Identity Strip */}
              <div className="bg-[#6B2D2B] bg-chevron-lines-subtle text-white p-5 sm:p-6 mt-auto">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-2xl font-bold tracking-wide text-white">
                      {FOUNDER_DATA.name}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#DFB678] font-semibold mt-0.5">
                      {FOUNDER_DATA.title}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/15 border border-[#DFB678]/40 text-xs font-semibold text-[#F8EFE2]">
                    Sonarpur, Kolkata
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-white/15 flex items-start gap-2.5 text-xs sm:text-sm text-[#F5EFE6]/90 italic font-serif leading-relaxed">
                  <Quote className="w-4 h-4 text-[#DFB678] shrink-0 mt-0.5" />
                  <p>“{FOUNDER_DATA.quote}”</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Story, 4 Experience Cards & Action Buttons (matches left column height) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#6B2D2B]">
                <MapPin className="w-3.5 h-3.5 text-[#C4924A]" />
                {COMPANY_INFO.name} • Sonarpur, Kolkata - 700 150
              </span>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#1E1A18] leading-snug">
                Direct Founder Accountability From Foundation to Handover
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#574F49] leading-relaxed">
                {FOUNDER_DATA.bio}
              </p>
            </div>

            {/* 4 Key Experience & Portfolio Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FOUNDER_DATA.experienceHighlights.map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-xl bg-[#F8F6F1] border border-[#E8E1D5] hover:border-[#C4924A]/70 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-2xl font-bold text-[#6B2D2B]">
                      {item.metric}
                    </span>
                    <Award className="w-5 h-5 text-[#C4924A] shrink-0" />
                  </div>
                  <h4 className="mt-2 text-sm font-bold text-[#1E1A18]">{item.title}</h4>
                  <p className="mt-1.5 text-xs text-[#5C544E] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onBookSiteVisit()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#6B2D2B] hover:bg-[#542120] text-white text-sm font-semibold tracking-wide transition-colors shadow-sm cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4 text-[#DFB678]" />
                Book a Site Visit
              </button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#6B2D2B] text-[#6B2D2B] hover:bg-[#F8F6F1] text-sm font-semibold tracking-wide transition-colors"
              >
                <Phone className="w-4 h-4" />
                Speak with {FOUNDER_DATA.name}: {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Tier 2: Full-Width Balanced 2x2 Completed Projects Track Record */}
        <div className="mt-10 rounded-xl border border-[#E8E1D5] bg-white overflow-hidden shadow-xs">
          <div className="bg-[#542120] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#DFB678]" />
              <h4 className="font-serif text-base font-semibold tracking-wide">
                Completed Projects Delivered in Sonarpur
              </h4>
            </div>
            <span className="text-[11px] uppercase tracking-wider text-[#DFB678] font-semibold">
              Verified Portfolio
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#EFEAE0]">
            {FOUNDER_DATA.deliveredMilestones.map((milestone) => (
              <div
                key={milestone.name}
                className="p-5 bg-white flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 hover:bg-[#FAF8F4] transition-colors"
              >
                <span className="inline-flex items-center justify-center self-start sm:self-center px-3 py-1 rounded bg-[#F8F6F1] border border-[#E2D8C7] text-xs font-bold text-[#6B2D2B] shrink-0 min-w-[105px]">
                  {milestone.tag}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-bold text-[#1E1A18] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{milestone.name}</span>
                  </p>
                  <p className="mt-1 text-xs text-[#5C544E] leading-relaxed">
                    {milestone.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
