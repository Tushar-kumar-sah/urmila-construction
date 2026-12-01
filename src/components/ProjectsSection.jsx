import React, { useMemo } from 'react';
import { PROJECTS, PROJECT_STATUSES } from '../data/siteData';
import ProjectCard from './ProjectCard';

export default function ProjectsSection({
  selectedCategory,
  onSelectCategory,
  onViewDetails,
  onDirectMessage,
  onBookVisit,
}) {
  const counts = useMemo(() => {
    const map = { All: PROJECTS.length };
    for (const status of PROJECT_STATUSES) {
      if (status !== 'All') {
        map[status] = PROJECTS.filter((p) => p.category === status).length;
      }
    }
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="relative pt-14 sm:pt-18 pb-16 sm:pb-20 bg-[#F8F6F1]">
      {/* Top Mahogany Split Backdrop (Matches Purti Homes Featured Projects Band) */}
      <div
        className="absolute top-0 inset-x-0 h-[440px] sm:h-[380px] lg:h-[340px] bg-[#6B2D2B] bg-chevron-lines-subtle pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#DFB678]">
            Portfolio Across South Kolkata &amp; Sonarpur
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-wide text-white uppercase">
            Our Projects
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#F5EFE6]/90 leading-relaxed">
            Explore our <strong className="font-semibold text-white">Ongoing</strong> developments,{' '}
            <strong className="font-semibold text-white">Completed</strong> landmarks, and{' '}
            <strong className="font-semibold text-white">Upcoming</strong> launches. Every project features instant direct messaging and booking options.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          role="tablist"
          aria-label="Filter projects by status"
        >
          {PROJECT_STATUSES.map((status) => {
            const isActive = selectedCategory === status;
            return (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(status)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#DFB678] text-[#1E1A18] shadow-md'
                    : 'bg-[#542120]/90 text-white border border-white/25 hover:bg-[#3D1716]'
                }`}
              >
                <span>{status === 'All' ? 'All Projects' : `${status} Projects`}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                    isActive ? 'bg-[#1E1A18]/15 text-[#1E1A18]' : 'bg-black/25 text-[#F3DFC1]'
                  }`}
                >
                  {counts[status]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Balanced Responsive Project Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewDetails={onViewDetails}
              onDirectMessage={onDirectMessage}
              onBookVisit={onBookVisit}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
