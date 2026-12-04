import React, { useState, useEffect } from 'react';
import { Phone, MapPin, X, ArrowUpRight, MessageCircle, CalendarCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY_INFO, getWhatsAppUrl } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Quality', href: '#quality' },
  { label: 'Site Visit', href: '#site-visit' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onNavigateSection, onOpenSiteVisit }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  const handleLinkClick = (e, href, categoryFilter) => {
    e.preventDefault();
    const id = href.replace('#', '');
    setActiveSection(id);
    setDrawerOpen(false);
    if (id === 'site-visit' && onOpenSiteVisit) {
      onOpenSiteVisit();
      return;
    }
    if (onNavigateSection) {
      onNavigateSection(id, categoryFilter);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full transition-shadow duration-300 shadow-md">
        {/* Top Mahogany Utility Bar — collapses gracefully on scroll */}
        <div
          className={`bg-[#542120] text-[#F5EFE6] text-xs transition-all duration-300 overflow-hidden ${
            isScrolled ? 'max-h-0 opacity-0' : 'max-h-14 opacity-100 border-b border-white/10'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-4 truncate">
              <span className="inline-flex items-center gap-1.5 text-[#F3DFC1] truncate">
                <MapPin className="w-3.5 h-3.5 text-[#DFB678] shrink-0" />
                <span className="truncate">{COMPANY_INFO.fullAddress}</span>
              </span>
            </div>
            <div className="hidden md:flex items-center gap-5 shrink-0 font-medium tracking-wider uppercase text-[11px]">
              <a
                href="#about"
                onClick={(e) => handleLinkClick(e, '#about')}
                className="hover:text-[#DFB678] transition-colors"
              >
                Legacy
              </a>
              <a
                href="#projects"
                onClick={(e) => handleLinkClick(e, '#projects')}
                className="hover:text-[#DFB678] transition-colors"
              >
                Projects
              </a>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-[#DFB678] hover:text-white transition-colors font-semibold"
              >
                <Phone className="w-3 h-3" />
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Main Sticky Navigation Bar */}
        <div className="bg-[#6B2D2B] bg-chevron-lines-subtle relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
            <a
              href="#top"
              onClick={(e) => handleLinkClick(e, '#top')}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB678] rounded-md"
              aria-label="Urmila Constructions Home"
            >
              <BrandLogo variant="light" showTagline={true} />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
              {NAV_LINKS.map((link) => {
                const id = link.href.replace('#', '');
                const isActive = activeSection === id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`relative py-2 text-sm font-medium tracking-wide transition-colors ${
                      isActive ? 'text-[#DFB678]' : 'text-white/90 hover:text-[#DFB678]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#DFB678] rounded-full" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right CTAs + Purti-Inspired Asymmetric Drawer Trigger */}
            <div className="flex items-center gap-3">
              <a
                href={COMPANY_INFO.phoneHref}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[#DFB678]/60 text-[#F8EFE2] hover:bg-[#DFB678] hover:text-[#1E1A18] text-xs font-semibold tracking-wide transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">{COMPANY_INFO.phoneDisplay}</span>
                <span className="xl:hidden">Call Now</span>
              </a>

              <button
                type="button"
                onClick={() => (onOpenSiteVisit ? onOpenSiteVisit() : null)}
                className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#C4924A] hover:bg-[#DFB678] text-[#1E1A18] text-xs font-bold tracking-wide uppercase transition-all shadow-sm cursor-pointer"
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                Site Visit
              </button>

              {/* Asymmetric 3-line Menu Button */}
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                className="p-2 rounded-md text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB678] transition-colors cursor-pointer"
              >
                <span className="flex flex-col items-end gap-1.5 w-7">
                  <span className="w-7 h-0.5 bg-white rounded-full" />
                  <span className="w-5 h-0.5 bg-[#DFB678] rounded-full" />
                  <span className="w-7 h-0.5 bg-white rounded-full" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Off-Canvas Luxury Slide Drawer (Desktop & Mobile) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="relative z-10 w-full max-w-md bg-[#16110B] bg-chevron-lines text-white h-full flex flex-col justify-between p-5 sm:p-8 shadow-2xl overflow-y-auto"
            aria-label="Full Site Menu"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <BrandLogo variant="light" showTagline={false} compact />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-[#DFB678] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-4 divide-y divide-white/10" aria-label="Drawer Links">
                {[
                  { label: 'HOME', href: '#top', sub: 'Welcome to Urmila Constructions' },
                  { label: 'ABOUT US & FOUNDER', href: '#about', sub: 'Sandeep Kanu • Portfolio & Track Record' },
                  { label: 'ONGOING PROJECTS', href: '#projects', category: 'Ongoing', sub: 'Missionpally, Opp. Sarada Vidyapith School' },
                  { label: 'COMPLETED PROJECTS', href: '#projects', category: 'Completed', sub: 'Sunview, Pramila, Sandhya-Mahesh & Maa Tara' },
                  { label: 'UPCOMING PROJECTS', href: '#projects', category: 'Upcoming', sub: 'Khirishtala, Near Powerhouse & Dasgupta Apt.' },
                  { label: 'QUALITY & CONSISTENCY', href: '#quality', sub: 'Believe in Quality & Consistency' },
                  { label: 'BOOK A SITE VISIT', href: '#site-visit', sub: 'Schedule Your Site Inspection' },
                  { label: 'CONTACT OFFICE', href: '#contact', sub: 'H.C. Sarani, Sonarpur, Kolkata 700 150' },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href, item.category)}
                    className="group flex items-center justify-between py-3.5 transition-colors hover:text-[#DFB678]"
                  >
                    <div>
                      <span className="block font-serif text-lg tracking-wide font-semibold">
                        {item.label}
                      </span>
                      <span className="block text-xs text-white/55 mt-0.5">{item.sub}</span>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[#DFB678] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-8 mt-6 border-t border-white/10 space-y-4">
              <div className="text-xs text-white/70 space-y-1">
                <p className="font-semibold text-[#DFB678] uppercase tracking-wider">
                  Direct Founder Desk — {COMPANY_INFO.founderName}
                </p>
                <p>{COMPANY_INFO.fullAddress}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded border border-[#DFB678]/60 text-white hover:bg-[#DFB678] hover:text-[#1E1A18] text-xs font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call 8777066045
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
