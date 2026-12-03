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
    <section id="projects" className="bg-[#F8F6F1]">
      {/* Clean Mahogany Section Header Band (no background seam cutting across cards) */}
      <div className="bg-[#6B2D2B] bg-chevron-lines-subtle pt-14 sm:pt-18 pb-10 sm:pb-12 border-b-4 border-[#C4924A]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#DFB678]">
              Urmila Constructions • Sonarpur Portfolio
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-wide text-white uppercase">
              Our Projects
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#F5EFE6]/90 leading-relaxed">
              Explore our <strong className="font-semibold text-white">Ongoing</strong> construction at Missionpally,{' '}
              <strong className="font-semibold text-white">Completed</strong> apartments at R.K. Pally, and{' '}
              <strong className="font-semibold text-white">Upcoming</strong> project at Sonarpur Khirishtala.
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
        </div>
      </div>

      {/* Balanced Centered Project Cards Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-wrap justify-center gap-7 items-stretch">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="w-full md:w-[calc(50%-0.875rem)] lg:w-[calc(33.333%-1.17rem)] flex"
            >
              <ProjectCard
                project={project}
                onViewDetails={onViewDetails}
                onDirectMessage={onDirectMessage}
                onBookVisit={onBookVisit}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
