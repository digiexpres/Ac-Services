import React from 'react';
import { Phone, Mail, MapPin, Clock, ArrowUp, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_LIST } from '../data/serviceData';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800 pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Col 1: Wordmark & Company Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="/tsacserviceslogo.png" 
                alt="TS A/C Services Logo" 
                className="h-10 w-auto object-contain bg-white/10 p-1 rounded-md"
              />
              <span className="text-xl font-bold tracking-tight text-white font-display">
                TS A/C Services
              </span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Providing professional air conditioner repair, chemical jet servicing, gas refilling, and home appliance maintenance across Hyderabad and Secunderabad. Built on 20+ years of hands-on technical experience.
            </p>

            <div className="flex items-center gap-2 text-slate-300 text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Doorstep Diagnosis · Transparent Pricing</span>
            </div>
          </div>

          {/* Col 2: Services Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Services Offered
            </div>
            <ul className="space-y-2">
              {SERVICES_LIST.slice(0, 5).map(service => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-white transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#appliances" className="hover:text-white transition-colors">
                  Home Appliances Repair
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Hyderabad Areas (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Key Localities
            </div>
            <ul className="space-y-1.5 text-slate-400">
              <li><a href="#areas" className="hover:text-white transition-colors">Gachibowli</a></li>
              <li><a href="#areas" className="hover:text-white transition-colors">Madhapur</a></li>
              <li><a href="#areas" className="hover:text-white transition-colors">Hitec City</a></li>
              <li><a href="#areas" className="hover:text-white transition-colors">Kukatpally</a></li>
              <li><a href="#areas" className="hover:text-white transition-colors">Banjara Hills</a></li>
              <li><a href="#areas" className="hover:text-white transition-colors">Salar Nagar</a></li>
              <li><a href="#areas" className="hover:text-white transition-colors">Secunderabad</a></li>
            </ul>
          </div>

          {/* Col 4: Contact & Workshop (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Contact & Address
            </div>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phonePrimaryRaw}`} className="text-slate-300 hover:text-white font-medium">
                  {BUSINESS_INFO.phonePrimary}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="text-slate-300 hover:text-white">
                  {BUSINESS_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>{BUSINESS_INFO.hours}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenBooking}
                className="w-full py-2 px-3 text-xs font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors text-center"
              >
                Book Doorstep Technician
              </button>
            </div>
          </div>

        </div>

        {/* Quiet Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <div>
            © {new Date().getFullYear()} TS A/C Services. All rights reserved · Hyderabad, Telangana.
          </div>
          <div className="flex items-center gap-4">
            <a href="https://tsacservices.in/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 transition-colors">
              tsacservices.in
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
