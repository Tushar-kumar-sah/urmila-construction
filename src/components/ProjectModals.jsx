import React, { useState, useEffect } from 'react';
import {
  X,
  MapPin,
  Building2,
  CheckCircle2,
  MessageCircle,
  CalendarCheck,
  Phone,
  Send,
  Layers,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { COMPANY_INFO, getWhatsAppUrl } from '../data/siteData';

export function ProjectDetailModal({ project, onClose, onDirectMessage, onBookVisit }) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [project, onClose]);

  if (!project) return null;

  const images = project.gallery?.length
    ? project.gallery
    : project.image
      ? [project.image]
      : [];
  const currentImg = images[activeImageIdx] || project.image;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E8E1D5]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-72 sm:h-96 overflow-hidden bg-[#16110B]">
          {currentImg ? (
            <img
              src={currentImg}
              alt={`${project.name} photo ${activeImageIdx + 1}`}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-white/75 px-6 text-center">
              <Building2 className="w-10 h-10 text-[#DFB678] mb-2" />
              <p className="font-serif text-xl font-semibold text-white">{project.name}</p>
              <p className="text-xs mt-1 text-white/65">Elevation image awaiting upload</p>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveImageIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1))
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveImageIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1))
                }
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div className="absolute bottom-4 left-5 right-5 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-full bg-[#C4924A] text-[#1E1A18] text-[11px] font-bold uppercase tracking-wider">
                {project.category} • {project.statusLabel}
              </span>
              <h3 id="project-modal-title" className="mt-2 font-serif text-2xl sm:text-3xl font-bold">
                {project.name}
              </h3>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/90">
                <MapPin className="w-4 h-4 text-[#DFB678] shrink-0" />
                {project.location}
              </p>
            </div>

            {images.length > 1 && (
              <div className="flex items-center gap-1.5 self-start sm:self-end">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                      idx === activeImageIdx
                        ? 'bg-[#DFB678] text-[#1E1A18]'
                        : 'bg-black/60 text-white hover:bg-black/80'
                    }`}
                  >
                    Photo {idx + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Quick Specs Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#F8F6F1] p-4 rounded-xl border border-[#E8E1D5] text-xs">
            <div>
              <span className="block text-[#8A8078] uppercase tracking-wider font-semibold">
                Building Type
              </span>
              <span className="mt-1 block font-bold text-[#1E1A18]">{project.configurations}</span>
            </div>
            <div>
              <span className="block text-[#8A8078] uppercase tracking-wider font-semibold">
                Elevation / Structure
              </span>
              <span className="mt-1 inline-flex items-center gap-1 font-bold text-[#1E1A18]">
                <Layers className="w-3.5 h-3.5 text-[#6B2D2B]" />
                {project.elevation}
              </span>
            </div>
            <div>
              <span className="block text-[#8A8078] uppercase tracking-wider font-semibold">
                Current Stage
              </span>
              <span className="mt-1 block font-bold text-[#6B2D2B]">{project.stage}</span>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold text-[#1E1A18]">Project Overview</h4>
            <p className="mt-2 text-sm text-[#574F49] leading-relaxed">{project.summary}</p>
            <p className="mt-2 text-sm font-bold text-[#6B2D2B]">{project.price}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="font-serif text-base font-bold text-[#1E1A18] flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#C4924A]" />
                Construction Highlights
              </h4>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#574F49]">
                {project.specifications.map((spec) => (
                  <li key={spec} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-base font-bold text-[#1E1A18]">
                Location &amp; Features
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.amenities.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-lg bg-[#F8F6F1] border border-[#E8E1D5] text-xs font-semibold text-[#1E1A18]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Action Buttons */}
          <div className="pt-5 border-t border-[#EFEAE0] flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onDirectMessage(project);
              }}
              className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#6B2D2B] text-[#6B2D2B] hover:bg-[#6B2D2B] hover:text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              Direct Message
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookVisit(project);
              }}
              className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#6B2D2B] hover:bg-[#542120] text-white text-xs sm:text-sm font-bold transition-colors shadow-sm cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-[#DFB678]" />
              Book Site Visit / Enquire
            </button>

            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#F8F6F1] hover:bg-[#EFEAE0] text-[#1E1A18] text-xs sm:text-sm font-bold transition-colors"
            >
              <Phone className="w-4 h-4 text-[#6B2D2B]" />
              Call
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DirectMessageModal({ project, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sentRef, setSentRef] = useState(null);

  useEffect(() => {
    if (project) {
      setMessage(
        `Hello Urmila Constructions, I would like details and site visit information for ${project.name} (${project.location}).`
      );
      setError('');
      setSentRef(null);
    }
  }, [project]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [project, onClose]);

  if (!project) return null;

  const composedWhatsAppText = `${message}${name ? `\nName: ${name}` : ''}${
    phone ? `\nPhone: ${phone}` : ''
  }`;

  const handleSubmitDirect = (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim() || digits.length < 10) {
      setError('Please enter your name and a valid 10-digit mobile number.');
      return;
    }
    setError('');
    const refId = `UC-DM-${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      const prev = JSON.parse(localStorage.getItem('uc_direct_messages') || '[]');
      localStorage.setItem(
        'uc_direct_messages',
        JSON.stringify([
          {
            refId,
            project: project.name,
            name,
            phone,
            message,
            at: new Date().toLocaleString('en-IN'),
          },
          ...prev,
        ])
      );
    } catch {
      // ignore storage errors
    }
    setSentRef(refId);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dm-modal-title"
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#E8E1D5]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Brand Strip */}
        <div className="bg-[#6B2D2B] bg-chevron-lines-subtle text-white p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {project.image ? (
              <img
                src={project.image}
                alt={project.name}
                className="w-12 h-12 rounded-lg object-cover border border-white/25 shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/25 flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5 text-[#DFB678]" />
              </div>
            )}
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#DFB678] font-bold">
                Direct Message • {project.category}
              </p>
              <h3 id="dm-modal-title" className="font-serif text-lg font-bold leading-snug">
                {project.name}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close direct message window"
            className="p-1.5 rounded-full hover:bg-white/15 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {sentRef ? (
            <div className="text-center space-y-4 py-2">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
                  Message Sent • Ref {sentRef}
                </span>
                <h4 className="mt-2 font-serif text-xl font-bold text-[#1E1A18]">
                  Message Saved for {COMPANY_INFO.founderName}’s Desk
                </h4>
                <p className="mt-1 text-sm text-[#5C544E]">
                  Your enquiry for <strong>{project.name}</strong> has been logged. Continue on WhatsApp for an immediate direct chat.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={getWhatsAppUrl(composedWhatsAppText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-lg border border-[#D8CFC0] text-[#1E1A18] hover:bg-[#F8F6F1] text-xs font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitDirect} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="dm-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1"
                  >
                    Your Name *
                  </label>
                  <input
                    id="dm-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] outline-none text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dm-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="dm-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="dm-message"
                  className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1"
                >
                  Direct Message
                </label>
                <textarea
                  id="dm-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] outline-none text-sm resize-none"
                />
              </div>

              {error && <p className="text-xs text-red-600">{error}</p>}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <a
                  href={getWhatsAppUrl(composedWhatsAppText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold tracking-wide transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Instant WhatsApp DM
                </a>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#6B2D2B] hover:bg-[#542120] text-white text-xs font-bold tracking-wide transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#DFB678]" />
                  Send Direct Enquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
