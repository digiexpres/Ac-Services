import React, { useState } from 'react';
import { Phone, Calendar, Menu, X, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/serviceData';

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenCallback: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Bar Contract: Exactly 3 Zones */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark with Official Logo */}
        <a 
          href="/" 
          className="flex items-center gap-2.5 group shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 rounded-lg py-1"
          title="TS A/C Services"
        >
          <img 
            src="/tsacserviceslogo.png" 
            alt="TS A/C Services Logo" 
            className="h-12 sm:h-13 w-auto object-contain drop-shadow-xs transition-transform group-hover:scale-105"
          />
          <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 font-display group-hover:text-sky-700 transition-colors">
            TS A/C Services
          </span>
        </a>

        {/* Zone 2: 4-6 clean text navigation links (hidden on mobile) */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
          <a href="#services" className="hover:text-slate-900 transition-colors whitespace-nowrap">
            Services
          </a>
          <a href="#gallery" className="hover:text-slate-900 transition-colors whitespace-nowrap">
            Work Gallery
          </a>
          <a href="#diagnostics" className="hover:text-slate-900 transition-colors whitespace-nowrap">
            Troubleshooter
          </a>
          <a href="#areas" className="hover:text-slate-900 transition-colors whitespace-nowrap">
            Service Areas
          </a>
          <a href="#about" className="hover:text-slate-900 transition-colors whitespace-nowrap">
            Why TS AC
          </a>
          <a href="#faq" className="hover:text-slate-900 transition-colors whitespace-nowrap">
            FAQ
          </a>
        </nav>

        {/* Zone 3: 1-2 primary actions */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${BUSINESS_INFO.phonePrimaryRaw}`}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
            title="Call TS A/C Services"
          >
            <Phone className="w-3.5 h-3.5 text-sky-600" />
            <span>{BUSINESS_INFO.phonePrimary}</span>
          </a>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-sm transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Service</span>
          </button>

          {/* Mobile hamburger menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg focus-visible:outline-2 focus-visible:outline-sky-600"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <div className="flex items-center gap-2 text-xs text-slate-500 pb-2 border-b border-slate-100">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Serving All Localities in Hyderabad · 20+ Yrs Exp</span>
          </div>

          <nav className="flex flex-col gap-2.5 text-sm font-medium text-slate-700 pt-1">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 px-2 hover:bg-slate-50 rounded-md transition-colors"
            >
              Services (AC & Appliances)
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 px-2 hover:bg-slate-50 rounded-md transition-colors"
            >
              On-Site Work Photos & Gallery
            </a>
            <a
              href="#diagnostics"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 px-2 hover:bg-slate-50 rounded-md transition-colors"
            >
              Issue Troubleshooter
            </a>
            <a
              href="#areas"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 px-2 hover:bg-slate-50 rounded-md transition-colors"
            >
              Hyderabad Localities Covered
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 px-2 hover:bg-slate-50 rounded-md transition-colors"
            >
              About TS A/C Services
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 px-2 hover:bg-slate-50 rounded-md transition-colors"
            >
              Frequently Asked Questions
            </a>
          </nav>

          <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
            <a
              href={`tel:${BUSINESS_INFO.phonePrimaryRaw}`}
              className="flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-semibold text-slate-900 bg-slate-100 rounded-lg text-center"
            >
              <Phone className="w-3.5 h-3.5 text-sky-600" />
              <span>Call Technician</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-semibold text-white bg-sky-600 rounded-lg text-center"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Doorstep Visit</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
