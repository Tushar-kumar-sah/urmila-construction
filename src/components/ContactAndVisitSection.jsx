import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  CalendarCheck,
  Mail,
  CheckCircle2,
  ExternalLink,
  UserCheck,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, PROJECTS, getWhatsAppUrl } from '../data/siteData';

const VISIT_SLOTS = [
  '10:00 AM – 12:00 PM',
  '12:00 PM – 03:00 PM',
  '03:00 PM – 05:30 PM',
  '05:30 PM – 07:00 PM',
];

const ENQUIRY_TYPES = [
  'Residential Flat Purchase Enquiry',
  'Ongoing / Upcoming Floor Plan & Pricing',
  'Land Joint Venture / Redevelopment',
  'General Construction Consultation',
];

function getTomorrowISO() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

function generateRefCode(prefix) {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function ContactAndVisitSection({
  activeTab,
  onTabChange,
  preselectedProjectName,
}) {
  const [visitForm, setVisitForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    project: preselectedProjectName || PROJECTS[0].name,
    visitDate: getTomorrowISO(),
    timeSlot: VISIT_SLOTS[0],
    pickupNeeded: false,
    notes: '',
  });
  const [visitErrors, setVisitErrors] = useState({});
  const [visitReceipt, setVisitReceipt] = useState(null);

  const [contactForm, setContactForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    subject: ENQUIRY_TYPES[0],
    message: '',
  });
  const [contactErrors, setContactErrors] = useState({});
  const [contactReceipt, setContactReceipt] = useState(null);

  useEffect(() => {
    if (preselectedProjectName) {
      setVisitForm((prev) => ({ ...prev, project: preselectedProjectName }));
    }
  }, [preselectedProjectName]);

  const validatePhone = (raw) => {
    const digits = raw.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 13;
  };

  const handleVisitSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!visitForm.fullName.trim()) errs.fullName = 'Please enter your full name.';
    if (!validatePhone(visitForm.phone)) {
      errs.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!visitForm.visitDate) errs.visitDate = 'Please select a preferred date.';

    setVisitErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const record = {
      ...visitForm,
      refId: generateRefCode('UC-SV'),
      submittedAt: new Date().toLocaleString('en-IN'),
    };
    try {
      const existing = JSON.parse(localStorage.getItem('uc_site_visits') || '[]');
      localStorage.setItem('uc_site_visits', JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage quota issues gracefully
    }
    setVisitReceipt(record);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!contactForm.fullName.trim()) errs.fullName = 'Please enter your full name.';
    if (!validatePhone(contactForm.phone)) {
      errs.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!contactForm.message.trim()) {
      errs.message = 'Please share a brief message or requirement.';
    }

    setContactErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const record = {
      ...contactForm,
      refId: generateRefCode('UC-MSG'),
      submittedAt: new Date().toLocaleString('en-IN'),
    };
    try {
      const existing = JSON.parse(localStorage.getItem('uc_contact_enquiries') || '[]');
      localStorage.setItem('uc_contact_enquiries', JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage quota issues gracefully
    }
    setContactReceipt(record);
  };

  return (
    <section
      id="site-visit"
      className="bg-[#F8F6F1] py-16 sm:py-22 border-t border-[#E8E1D5]"
    >
      <div id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#C4924A]">
            Visit Us or Connect Directly
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1E1A18] uppercase tracking-wide">
            Site Visit &amp; Contact Office
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5C544E] leading-relaxed">
            Walk through our ongoing &amp; delivered residences in Sonarpur or send a message directly to {COMPANY_INFO.founderName}’s desk.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Office & Location Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#6B2D2B] bg-chevron-lines-subtle text-white p-6 sm:p-8 shadow-xl">
              <p className="text-xs uppercase tracking-[0.18em] text-[#DFB678] font-bold">
                Head Office &amp; Consultation Desk
              </p>
              <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                {COMPANY_INFO.name}
              </h3>
              <p className="text-xs italic font-serif text-[#F3DFC1] mt-0.5">
                {COMPANY_INFO.tagline}
              </p>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <UserCheck className="w-5 h-5 text-[#DFB678] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/65 font-semibold">
                      Founder / Principal Contact
                    </p>
                    <p className="font-semibold text-white mt-0.5">{COMPANY_INFO.founderName}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#DFB678] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/65 font-semibold">
                      Mobile &amp; WhatsApp
                    </p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="font-semibold text-white hover:text-[#DFB678] transition-colors mt-0.5 inline-block text-base"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#DFB678] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/65 font-semibold">
                      Office Address
                    </p>
                    <p className="text-white/95 mt-0.5 leading-relaxed">
                      {COMPANY_INFO.addressLine1}
                      <br />
                      {COMPANY_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#DFB678] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/65 font-semibold">
                      Site Visit &amp; Office Hours
                    </p>
                    <p className="text-white/95 mt-0.5">{COMPANY_INFO.officeHours}</p>
                  </div>
                </div>
              </div>

              {/* Quick Conversion Buttons */}
              <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white text-[#542120] hover:bg-[#DFB678] hover:text-[#1E1A18] text-xs font-bold tracking-wide transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call {COMPANY_INFO.phoneRaw}
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold tracking-wide transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Direct
                </a>
              </div>
            </div>

            {/* Interactive Location Summary Card */}
            <div className="rounded-2xl bg-white border border-[#E8E1D5] p-5 sm:p-6 shadow-xs flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#6B2D2B]">
                  Easy Connectivity
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1E1A18]">
                  H.C. Sarani, Sonarpur • Pin 700 150
                </p>
                <p className="mt-0.5 text-xs text-[#5C544E]">
                  Accessible to Missionpally, R.K. Pally, Baikunthpur &amp; Powerhouse
                </p>
              </div>
              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#6B2D2B] text-[#6B2D2B] hover:bg-[#6B2D2B] hover:text-white text-xs font-bold shrink-0 transition-colors"
              >
                <span>Open Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Dual Interactive Forms Card */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E8E1D5] shadow-xl overflow-hidden">
            {/* Form Mode Switcher Tabs */}
            <div className="grid grid-cols-2 border-b border-[#EFEAE0] bg-[#FAF8F4]">
              <button
                type="button"
                onClick={() => onTabChange('visit')}
                className={`py-4 px-4 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 border-b-2 transition-all cursor-pointer ${
                  activeTab === 'visit'
                    ? 'border-[#6B2D2B] text-[#6B2D2B] bg-white'
                    : 'border-transparent text-[#6B625B] hover:text-[#1E1A18]'
                }`}
              >
                <CalendarCheck className="w-4 h-4 text-[#C4924A]" />
                <span>Book a Site Visit</span>
              </button>

              <button
                type="button"
                onClick={() => onTabChange('contact')}
                className={`py-4 px-4 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 border-b-2 transition-all cursor-pointer ${
                  activeTab === 'contact'
                    ? 'border-[#6B2D2B] text-[#6B2D2B] bg-white'
                    : 'border-transparent text-[#6B625B] hover:text-[#1E1A18]'
                }`}
              >
                <Mail className="w-4 h-4 text-[#C4924A]" />
                <span>Contact &amp; Enquiry Form</span>
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {/* TAB 1: SITE VISIT BOOKING FORM */}
              {activeTab === 'visit' && (
                <div>
                  {visitReceipt ? (
                    <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-4">
                      <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold tracking-wider uppercase">
                          Booking Ref: {visitReceipt.refId}
                        </span>
                        <h3 className="mt-2 font-serif text-2xl font-bold text-[#1E1A18]">
                          Site Visit Request Confirmed!
                        </h3>
                        <p className="mt-1 text-sm text-[#574F49]">
                          Thank you, <strong>{visitReceipt.fullName}</strong>. Our site coordinator will reach out on{' '}
                          <strong>{visitReceipt.phone}</strong> ahead of your visit to{' '}
                          <strong>{visitReceipt.project}</strong>.
                        </p>
                      </div>

                      <div className="bg-white rounded-lg border border-emerald-200 p-4 text-left text-xs space-y-1.5 max-w-md mx-auto">
                        <p>
                          <span className="text-[#6B625B]">Selected Project:</span>{' '}
                          <strong className="text-[#1E1A18]">{visitReceipt.project}</strong>
                        </p>
                        <p>
                          <span className="text-[#6B625B]">Date &amp; Slot:</span>{' '}
                          <strong className="text-[#1E1A18]">
                            {visitReceipt.visitDate} ({visitReceipt.timeSlot})
                          </strong>
                        </p>
                        <p>
                          <span className="text-[#6B625B]">Station Pickup Requested:</span>{' '}
                          <strong className="text-[#1E1A18]">
                            {visitReceipt.pickupNeeded ? 'Yes (Sonarpur Station / H.C. Sarani)' : 'No, Direct Arrival'}
                          </strong>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <a
                          href={getWhatsAppUrl(
                            `Hello Urmila Constructions, I have booked a Site Visit (Ref: ${visitReceipt.refId}) for ${visitReceipt.project} on ${visitReceipt.visitDate} (${visitReceipt.timeSlot}). Name: ${visitReceipt.fullName}, Phone: ${visitReceipt.phone}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Share Booking via WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => setVisitReceipt(null)}
                          className="px-4 py-2.5 rounded-lg border border-[#6B2D2B] text-[#6B2D2B] hover:bg-[#F8F6F1] text-xs font-bold transition-colors cursor-pointer"
                        >
                          Schedule Another Visit
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleVisitSubmit} noValidate className="space-y-5">
                      <div>
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1E1A18]">
                          Schedule Your Guided Property Tour
                        </h3>
                        <p className="text-xs sm:text-sm text-[#5C544E] mt-1">
                          Visit our ongoing site in Missionpally or view completed apartments in R.K. Pally.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="visit-name"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            id="visit-name"
                            type="text"
                            value={visitForm.fullName}
                            onChange={(e) =>
                              setVisitForm({ ...visitForm, fullName: e.target.value })
                            }
                            placeholder="Enter your full name"
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] focus:ring-2 focus:ring-[#6B2D2B]/15 outline-none text-sm"
                          />
                          {visitErrors.fullName && (
                            <p className="mt-1 text-xs text-red-600">{visitErrors.fullName}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="visit-phone"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1.5"
                          >
                            Mobile / WhatsApp Number *
                          </label>
                          <input
                            id="visit-phone"
                            type="tel"
                            value={visitForm.phone}
                            onChange={(e) =>
                              setVisitForm({ ...visitForm, phone: e.target.value })
                            }
                            placeholder="10-digit mobile number"
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] focus:ring-2 focus:ring-[#6B2D2B]/15 outline-none text-sm"
                          />
                          {visitErrors.phone && (
                            <p className="mt-1 text-xs text-red-600">{visitErrors.phone}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="visit-project"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1.5"
                          >
                            Select Project *
                          </label>
                          <select
                            id="visit-project"
                            value={visitForm.project}
                            onChange={(e) =>
                              setVisitForm({ ...visitForm, project: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] focus:ring-2 focus:ring-[#6B2D2B]/15 outline-none text-sm bg-white"
                          >
                            {PROJECTS.map((p) => (
                              <option key={p.id} value={p.name}>
                                {p.name} ({p.category})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="visit-email"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1.5"
                          >
                            Email (Optional)
                          </label>
                          <input
                            id="visit-email"
                            type="email"
                            value={visitForm.email}
                            onChange={(e) =>
                              setVisitForm({ ...visitForm, email: e.target.value })
                            }
                            placeholder="you@example.com"
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] focus:ring-2 focus:ring-[#6B2D2B]/15 outline-none text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="visit-date"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1.5"
                          >
                            Preferred Visit Date *
                          </label>
                          <input
                            id="visit-date"
                            type="date"
                            min={getTomorrowISO()}
                            value={visitForm.visitDate}
                            onChange={(e) =>
                              setVisitForm({ ...visitForm, visitDate: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] focus:ring-2 focus:ring-[#6B2D2B]/15 outline-none text-sm"
                          />
                          {visitErrors.visitDate && (
                            <p className="mt-1 text-xs text-red-600">{visitErrors.visitDate}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="visit-slot"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1.5"
                          >
                            Preferred Time Slot
                          </label>
                          <select
                            id="visit-slot"
                            value={visitForm.timeSlot}
                            onChange={(e) =>
                              setVisitForm({ ...visitForm, timeSlot: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] focus:ring-2 focus:ring-[#6B2D2B]/15 outline-none text-sm bg-white"
                          >
                            {VISIT_SLOTS.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <label className="flex items-center gap-2.5 text-sm text-[#4A423C] cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={visitForm.pickupNeeded}
                          onChange={(e) =>
                            setVisitForm({ ...visitForm, pickupNeeded: e.target.checked })
                          }
                          className="w-4 h-4 accent-[#6B2D2B] rounded"
                        />
                        <span>
                          Request visit coordination from Sonarpur Station / H.C. Sarani office
                        </span>
                      </label>

                      <div>
                        <label
                          htmlFor="visit-notes"
                          className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1.5"
                        >
                          Preferred Configuration / Notes (Optional)
                        </label>
                        <textarea
                          id="visit-notes"
                          rows={2}
                          value={visitForm.notes}
                          onChange={(e) =>
                            setVisitForm({ ...visitForm, notes: e.target.value })
                          }
                          placeholder="e.g. Looking for a 3 BHK east-facing flat with covered parking"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] focus:ring-2 focus:ring-[#6B2D2B]/15 outline-none text-sm resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 px-6 rounded-lg bg-[#6B2D2B] hover:bg-[#542120] text-white font-bold text-sm tracking-wide transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <CalendarCheck className="w-4 h-4 text-[#DFB678]" />
                        Confirm Site Visit Request
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* TAB 2: CONTACT & GENERAL ENQUIRY FORM */}
              {activeTab === 'contact' && (
                <div>
                  {contactReceipt ? (
                    <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-4">
                      <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold tracking-wider uppercase">
                          Enquiry Ref: {contactReceipt.refId}
                        </span>
                        <h3 className="mt-2 font-serif text-2xl font-bold text-[#1E1A18]">
                          Thank You for Reaching Out!
                        </h3>
                        <p className="mt-1 text-sm text-[#574F49]">
                          We have logged your message regarding{' '}
                          <strong>{contactReceipt.subject}</strong>. {COMPANY_INFO.founderName}’s team will call you on{' '}
                          <strong>{contactReceipt.phone}</strong> shortly.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <a
                          href={getWhatsAppUrl(
                            `Hello Urmila Constructions (Ref: ${contactReceipt.refId}), Subject: ${contactReceipt.subject}. Name: ${contactReceipt.fullName}, Mobile: ${contactReceipt.phone}. Message: ${contactReceipt.message}`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Send Now on WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setContactReceipt(null);
                            setContactForm({
                              fullName: '',
                              phone: '',
                              email: '',
                              subject: ENQUIRY_TYPES[0],
                              message: '',
                            });
                          }}
                          className="px-4 py-2.5 rounded-lg border border-[#6B2D2B] text-[#6B2D2B] hover:bg-[#F8F6F1] text-xs font-bold transition-colors cursor-pointer"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} noValidate className="space-y-5">
                      <div>
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1E1A18]">
                          Send an Enquiry to Our Office
                        </h3>
                        <p className="text-xs sm:text-sm text-[#5C544E] mt-1">
                          Ask about floor plans, bank loan approvals, pricing, or joint-venture land development.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1.5"
                          >
                            Your Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={contactForm.fullName}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, fullName: e.target.value })
                            }
                            placeholder="Enter your full name"
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] focus:ring-2 focus:ring-[#6B2D2B]/15 outline-none text-sm"
                          />
                          {contactErrors.fullName && (
                            <p className="mt-1 text-xs text-red-600">{contactErrors.fullName}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1.5"
                          >
                            Mobile Number *
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            value={contactForm.phone}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, phone: e.target.value })
                            }
                            placeholder="10-digit mobile number"
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] focus:ring-2 focus:ring-[#6B2D2B]/15 outline-none text-sm"
                          />
                          {contactErrors.phone && (
                            <p className="mt-1 text-xs text-red-600">{contactErrors.phone}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1.5"
                          >
                            Email Address
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={contactForm.email}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, email: e.target.value })
                            }
                            placeholder="you@example.com"
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] focus:ring-2 focus:ring-[#6B2D2B]/15 outline-none text-sm"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-subject"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1.5"
                          >
                            Enquiry Topic
                          </label>
                          <select
                            id="contact-subject"
                            value={contactForm.subject}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, subject: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] focus:ring-2 focus:ring-[#6B2D2B]/15 outline-none text-sm bg-white"
                          >
                            {ENQUIRY_TYPES.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-bold uppercase tracking-wider text-[#4A423C] mb-1.5"
                        >
                          Your Message *
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={contactForm.message}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, message: e.target.value })
                          }
                          placeholder="Tell us about your home requirement, preferred location in Sonarpur, or project question..."
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CFC0] focus:border-[#6B2D2B] focus:ring-2 focus:ring-[#6B2D2B]/15 outline-none text-sm resize-none"
                        />
                        {contactErrors.message && (
                          <p className="mt-1 text-xs text-red-600">{contactErrors.message}</p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 px-6 rounded-lg bg-[#6B2D2B] hover:bg-[#542120] text-white font-bold text-sm tracking-wide transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Send className="w-4 h-4 text-[#DFB678]" />
                        Submit Contact Enquiry
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
