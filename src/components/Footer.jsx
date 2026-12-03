import React, { useState, useEffect } from 'react';
import {
  Phone,
  MapPin,
  MessageCircle,
  CalendarCheck,
  ChevronUp,
  CheckCircle2,
  ShieldCheck,
  Award,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY_INFO, getWhatsAppUrl } from '../data/siteData';

export default function Footer({ onNavigateSection, onOpenSiteVisit }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <footer className="bg-espresso-gradient bg-chevron-lines text-white pt-14 sm:pt-16 pb-24 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Brand & Quality Pillars Row (Matches Purti Footer Structure) */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-white/10">
            <BrandLogo variant="light" showTagline={true} />

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 border border-white/15">
                <ShieldCheck className="w-4 h-4 text-[#DFB678]" />
                <span>{COMPANY_INFO.tagline}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 border border-white/15">
                <Award className="w-4 h-4 text-[#DFB678]" />
                <span>Sonarpur, Kolkata - 700 150</span>
              </div>
            </div>
          </div>

          {/* Middle Contact, Navigation & Quick Links Grid */}
          <div className="py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 border-b border-white/10">
            <div className="lg:col-span-5 space-y-3 text-sm">
              <p className="text-xs uppercase tracking-[0.2em] text-[#DFB678] font-bold">
                Office &amp; Direct Desk
              </p>
              <p className="flex items-start gap-2.5 text-white/90 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#DFB678] shrink-0 mt-1" />
                <span>{COMPANY_INFO.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2.5 text-white/90">
                <Phone className="w-4 h-4 text-[#DFB678] shrink-0" />
                <span>
                  {COMPANY_INFO.founderName}:{' '}
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-semibold text-white hover:text-[#DFB678] transition-colors"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </span>
              </p>
              <p className="text-xs text-white/60 pt-1">{COMPANY_INFO.officeHours}</p>
            </div>

            <div className="lg:col-span-3 space-y-2.5 text-sm">
              <p className="text-xs uppercase tracking-[0.2em] text-[#DFB678] font-bold mb-3">
                Explore
              </p>
              {[
                { label: 'About Us & Founder', id: 'about' },
                { label: 'Ongoing (Missionpally)', id: 'projects', category: 'Ongoing' },
                { label: 'Completed (R.K. Pally)', id: 'projects', category: 'Completed' },
                { label: 'Upcoming (Khirishtala)', id: 'projects', category: 'Upcoming' },
                { label: 'Quality & Consistency', id: 'quality' },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => onNavigateSection(link.id, link.category)}
                  className="block text-left text-white/80 hover:text-[#DFB678] transition-colors text-xs sm:text-sm cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Newsletter / Launch Alert Subscribe Bar (Purti Style) */}
            <div className="lg:col-span-4 space-y-4">
              <p className="text-sm font-semibold text-white">
                Subscribe for Upcoming Project Launches
              </p>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 text-xs text-emerald-300 bg-emerald-950/50 border border-emerald-700/50 px-3.5 py-2.5 rounded-lg">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Thank you! We will notify you on new Sonarpur launches.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="flex items-end gap-3">
                  <div className="flex-1">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your Email ID"
                      aria-label="Email address for project updates"
                      className="w-full bg-transparent border-b border-white/30 focus:border-[#DFB678] py-2 text-sm text-white placeholder:text-white/45 outline-none transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded border border-[#C4924A] text-[#DFB678] hover:bg-[#C4924A] hover:text-[#1E1A18] text-xs font-bold tracking-wide transition-colors cursor-pointer shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
              {emailError && <p className="text-xs text-red-400">{emailError}</p>}
            </div>
          </div>

          {/* Bottom Copyright Row */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55 md:pr-44">
            <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All Rights Reserved.</p>
            <p className="italic font-serif text-[#DFB678]/90">
              “{COMPANY_INFO.tagline}”
            </p>
          </div>
        </div>
      </footer>

      {/* Desktop Floating WhatsApp & Scroll-To-Top Buttons */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-30 items-center gap-3">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message Urmila Constructions on WhatsApp"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold shadow-lg transition-transform hover:-translate-y-0.5"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Us</span>
        </a>

        {showScrollTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="w-10 h-10 rounded-full bg-[#6B2D2B] hover:bg-[#542120] border border-[#DFB678]/60 text-white flex items-center justify-center shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Mobile Bottom Conversion Dock */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#16110B]/95 backdrop-blur-md border-t border-white/15 px-3 py-2 grid grid-cols-3 gap-2 shadow-2xl">
        <a
          href={COMPANY_INFO.phoneHref}
          className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/10 text-white text-xs font-bold"
        >
          <Phone className="w-3.5 h-3.5 text-[#DFB678]" />
          <span>Call</span>
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#25D366] text-white text-xs font-bold"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => onOpenSiteVisit()}
          className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#C4924A] text-[#1E1A18] text-xs font-bold cursor-pointer"
        >
          <CalendarCheck className="w-3.5 h-3.5" />
          <span>Site Visit</span>
        </button>
      </div>
    </>
  );
}
