import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import AboutSection from './components/AboutSection';
import QualityAndTestimonials from './components/QualityAndTestimonials';
import ContactAndVisitSection from './components/ContactAndVisitSection';
import Footer from './components/Footer';
import { ProjectDetailModal, DirectMessageModal } from './components/ProjectModals';

export default function App() {
  const [selectedProjectForDetails, setSelectedProjectForDetails] = useState(null);
  const [selectedProjectForDM, setSelectedProjectForDM] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [formTab, setFormTab] = useState('visit');
  const [visitProjectName, setVisitProjectName] = useState('');

  const scrollToId = useCallback((id, categoryFilter) => {
    if (categoryFilter) {
      setSelectedCategory(categoryFilter);
    }
    if (id === 'contact') {
      setFormTab('contact');
      document.getElementById('site-visit')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (id === 'site-visit') {
      setFormTab('visit');
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleBookVisit = useCallback((project) => {
    if (project?.name) {
      setVisitProjectName(project.name);
    }
    setFormTab('visit');
    document.getElementById('site-visit')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E1A18] overflow-x-hidden">
      <Navbar
        onNavigateSection={scrollToId}
        onOpenSiteVisit={() => handleBookVisit()}
      />

      <main className="flex-1">
        <HeroSection
          onExploreProjects={() => scrollToId('projects')}
          onBookSiteVisit={handleBookVisit}
        />

        <ProjectsSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onViewDetails={(project) => setSelectedProjectForDetails(project)}
          onDirectMessage={(project) => setSelectedProjectForDM(project)}
          onBookVisit={handleBookVisit}
        />

        <AboutSection onBookSiteVisit={handleBookVisit} />

        <QualityAndTestimonials
          onExploreProjects={() => scrollToId('projects')}
        />

        <ContactAndVisitSection
          activeTab={formTab}
          onTabChange={setFormTab}
          preselectedProjectName={visitProjectName}
        />
      </main>

      <Footer
        onNavigateSection={scrollToId}
        onOpenSiteVisit={handleBookVisit}
      />

      <ProjectDetailModal
        project={selectedProjectForDetails}
        onClose={() => setSelectedProjectForDetails(null)}
        onDirectMessage={(project) => setSelectedProjectForDM(project)}
        onBookVisit={handleBookVisit}
      />

      <DirectMessageModal
        project={selectedProjectForDM}
        onClose={() => setSelectedProjectForDM(null)}
      />
    </div>
  );
}
