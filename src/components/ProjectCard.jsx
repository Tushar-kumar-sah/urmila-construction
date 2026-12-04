import React from 'react';
import {
  MapPin,
  ArrowUpRight,
  MessageCircle,
  CalendarCheck,
  Phone,
  Award,
  Building2,
  Layers,
  Images,
  ImagePlus,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

const STATUS_BADGE_STYLES = {
  Ongoing: {
    pill: 'bg-amber-50 text-amber-900 border-amber-200',
    dot: 'bg-amber-500',
  },
  Completed: {
    pill: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    dot: 'bg-emerald-600',
  },
  Upcoming: {
    pill: 'bg-[#FBF5EA] text-[#7A5117] border-[#E6CA9B]',
    dot: 'bg-[#C4924A]',
  },
};

export default function ProjectCard({
  project,
  onViewDetails,
  onDirectMessage,
  onBookVisit,
}) {
  // Elevation-only front view (e.g., Dasgupta Apartment):
  // Shows ONLY the exact elevation picture and project title until clicked.
  if (project.elevationOnly) {
    return (
      <article
        onClick={() => onViewDetails(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onViewDetails(project);
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={`View details for ${project.name}`}
        className="w-full self-center bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-[#E8E1D5] flex flex-col group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B2D2B]"
      >
        <div className="bg-[#FAF8F4] flex items-center justify-center overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.name} front elevation`}
              className="w-full h-auto block object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              loading="lazy"
            />
          ) : (
            <div className="p-8 min-h-[320px] text-center flex flex-col items-center justify-center gap-3 text-[#6B2D2B]">
              <div className="w-14 h-14 rounded-full bg-[#6B2D2B]/10 flex items-center justify-center">
                <ImagePlus className="w-7 h-7 text-[#6B2D2B]" />
              </div>
              <p className="font-serif text-lg font-semibold text-[#1E1A18]">
                {project.name} Elevation
              </p>
              <p className="text-xs text-[#5C544E] max-w-[230px] leading-relaxed">
                Upload your exact elevation photo in chat to display it here. Click card to preview details.
              </p>
            </div>
          )}
        </div>

        <div className="px-4 sm:px-5 py-4 bg-white border-t border-[#EFEAE0] flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1E1A18] leading-snug">
            {project.name}
          </h3>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B2D2B] group-hover:text-[#C4924A] transition-colors shrink-0 whitespace-nowrap">
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </article>
    );
  }

  const badgeStyle = STATUS_BADGE_STYLES[project.category] || STATUS_BADGE_STYLES.Ongoing;
  const photoCount = project.gallery?.length || 1;

  return (
    <article className="w-full bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-[#E8E1D5] flex flex-col h-full group">
      {/* Top Card Header Bar — sits cleanly ABOVE image with zero photo overlap */}
      <div className="px-4 py-3 bg-[#FAF8F4] border-b border-[#EFEAE0] flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className="w-6 h-6 rounded bg-[#6B2D2B] text-[#DFB678] flex items-center justify-center shrink-0">
            <Award className="w-3.5 h-3.5" />
          </span>
          <span className="text-xs font-semibold text-[#1E1A18] truncate">
            {project.ribbonText}
          </span>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border shrink-0 ${badgeStyle.pill}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${badgeStyle.dot}`} />
          {project.category}
        </span>
      </div>

      {/* Unobstructed Project Image — zero overlapping chips over building/signboards */}
      <div
        onClick={() => onViewDetails(project)}
        className="relative aspect-[4/3] overflow-hidden bg-[#EFEAE0] cursor-pointer"
      >
        <img
          src={project.image}
          alt={`${project.name} — ${project.category} project at ${project.location}`}
          className={`w-full h-full object-cover ${project.imagePosition || 'object-center'} transition-transform duration-500 group-hover:scale-105`}
          loading="lazy"
        />
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Configuration & Photo Gallery Count Row */}
        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#F2EDE4]">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B2D2B] truncate">
            <Building2 className="w-3.5 h-3.5 text-[#C4924A] shrink-0" />
            <span className="truncate">{project.configurations}</span>
          </span>

          {photoCount > 1 && (
            <button
              type="button"
              onClick={() => onViewDetails(project)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FAF8F4] border border-[#E2D8C7] hover:border-[#6B2D2B] text-[#6B2D2B] text-[11px] font-bold shrink-0 cursor-pointer transition-colors"
              title="View all project photos"
            >
              <Images className="w-3 h-3" />
              <span>{photoCount} Photos</span>
            </button>
          )}
        </div>

        {/* Title & Address */}
        <div className="md:min-h-[82px]">
          <h3 className="font-serif text-xl font-bold text-[#1E1A18] leading-snug">
            {project.name}
          </h3>
          <p className="mt-1 inline-flex items-start gap-1.5 text-xs text-[#5C544E] leading-relaxed">
            <MapPin className="w-3.5 h-3.5 text-[#6B2D2B] shrink-0 mt-0.5" />
            <span>{project.location}</span>
          </p>
        </div>

        {/* Summary */}
        <p className="mt-3 text-sm text-[#574F49] leading-relaxed line-clamp-3 md:min-h-[68px]">
          {project.summary}
        </p>

        {/* Key Meta Grid & Status Row */}
        <div className="mt-auto pt-4">
          <div className="pt-3.5 border-t border-[#F0EAE0] grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="block text-[#8A8078] uppercase tracking-wider text-[10px] font-semibold">
                Building Type
              </span>
              <span className="mt-0.5 inline-flex items-center gap-1 font-semibold text-[#1E1A18]">
                <Layers className="w-3 h-3 text-[#C4924A] shrink-0" />
                {project.elevation}
              </span>
            </div>
            <div>
              <span className="block text-[#8A8078] uppercase tracking-wider text-[10px] font-semibold">
                Current Stage
              </span>
              <span className="mt-0.5 block font-semibold text-[#1E1A18]">
                {project.stage}
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 text-xs pt-2">
            <span className="font-semibold text-[#6B2D2B] truncate">{project.price}</span>
            <span className="text-[#6B625B] font-medium shrink-0">{project.statusLabel}</span>
          </div>
        </div>
      </div>

      {/* Bottom Cream Action Strip: Details + Direct Message + Primary CTA */}
      <div className="bg-[#F8F6F1] border-t border-[#E8E1D5] p-4 mt-auto space-y-3">
        <div className="flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="inline-flex items-center gap-1 font-semibold text-[#1E1A18] hover:text-[#6B2D2B] transition-colors cursor-pointer"
          >
            <ArrowUpRight className="w-3.5 h-3.5 text-[#6B2D2B]" />
            <span>View Project Details</span>
          </button>

          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-1 font-semibold text-[#6B2D2B] hover:text-[#C4924A] transition-colors"
            title={`Call ${COMPANY_INFO.phoneDisplay} regarding ${project.name}`}
          >
            <Phone className="w-3 h-3" />
            <span>Call Desk</span>
          </a>
        </div>

        {/* Dedicated Per-Project Direct Message & Call-To-Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onDirectMessage(project)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#6B2D2B] bg-white hover:bg-[#6B2D2B] text-[#6B2D2B] hover:text-white text-xs font-bold tracking-wide transition-colors cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Direct Message</span>
          </button>

          <button
            type="button"
            onClick={() => onBookVisit(project)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#6B2D2B] hover:bg-[#542120] text-white text-xs font-bold tracking-wide transition-colors shadow-xs cursor-pointer"
          >
            <CalendarCheck className="w-3.5 h-3.5 text-[#DFB678] shrink-0" />
            <span>
              {project.category === 'Completed'
                ? 'Enquire Now'
                : project.category === 'Upcoming'
                  ? 'Register Interest'
                  : 'Book Site Visit'}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
