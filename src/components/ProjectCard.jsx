import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, onViewDetails }) {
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
      className="w-full bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-[#E8E1D5] flex flex-col h-full group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B2D2B]"
    >
      {/* Pure, unobstructed project building / elevation visual */}
      <div className="relative aspect-[10/10.5] bg-[#FAF8F4] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.name} elevation`}
          className={`w-full h-full object-cover ${project.imagePosition || 'object-center'} transition-transform duration-500 group-hover:scale-[1.03]`}
          loading="lazy"
        />
      </div>

      {/* Clean bottom bar: Project Name + View Details CTA */}
      <div className="px-4 sm:px-5 py-4 bg-white border-t border-[#EFEAE0] flex items-center justify-between gap-2.5 min-h-[68px] mt-auto">
        <h3 className="font-serif text-base sm:text-lg font-bold text-[#1E1A18] leading-snug">
          {project.name}
        </h3>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9E7232] group-hover:text-[#6B2D2B] transition-colors shrink-0 whitespace-nowrap">
          <span>View Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </article>
  );
}
