import React, { useState } from 'react';
import { Phone, Calendar, MessageSquare, CheckCircle2, Clock, Wrench, Shield, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/serviceData';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const [quickPhone, setQuickPhone] = useState('');
  const [quickLocality, setQuickLocality] = useState('');
  const [callbackRequested, setCallbackRequested] = useState(false);

  const handleQuickCallback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickPhone.trim()) return;
    setCallbackRequested(true);
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      `Hello TS A/C Services, I need repair / servicing assistance for my appliance in Hyderabad. Please let me know your technician availability.`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/70 via-white to-slate-50 border-b border-slate-200">
      {/* Background subtle technical grid */}
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-18 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Value Proposition & High-Intent Conversion */}
          <div className="lg:col-span-7 space-y-6">
            {/* Trust Kicker - Zero-Pill Discipline */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-sky-800">
              <span>Hyderabad Local Specialists</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>20+ Years Hands-On Experience</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span className="text-emerald-700 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Technicians on Duty Today
              </span>
            </div>

            {/* Headline with text-wrap: balance */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-display text-balance leading-tight">
              Reliable AC & Appliance Repair in Hyderabad
            </h1>

            {/* Sub-proposition */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Facing an AC cooling breakdown, water leakage, or appliance fault? With over 20 years of field experience, TS A/C Services delivers prompt, honest diagnosis and genuine doorstep repairs across Hyderabad and Secunderabad.
            </p>

            {/* Action Bar (Phone Call, Book, WhatsApp) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`tel:${BUSINESS_INFO.phonePrimaryRaw}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                <Phone className="w-4 h-4 text-sky-400" />
                <span>Call {BUSINESS_INFO.phonePrimary}</span>
              </a>

              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-900 bg-sky-400 hover:bg-sky-300 rounded-lg shadow-xs transition-all focus-visible:outline-2 focus-visible:outline-sky-500"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Doorstep Visit</span>
              </button>

              <button
                type="button"
                onClick={openWhatsApp}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
                title="Chat with technician on WhatsApp"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp Enquiry</span>
              </button>
            </div>

            {/* Key Service Guarantees - Inline editorial presentation */}
            <div className="pt-4 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Clear upfront estimates before repair</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Genuine brand-compatible spares</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Same-day technician visits</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quick-Dispatch Card */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-xl shadow-md p-6 sm:p-7 relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                <div className="flex items-center gap-3">
                  <img
                    src="/tsacserviceslogo.png"
                    alt="TS A/C Services"
                    className="w-12 h-12 object-contain shrink-0"
                  />
                  <div>
                    <h2 className="text-base font-bold text-slate-900 font-display">
                      Need Quick Assistance?
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Direct technician dispatch across Hyderabad
                    </p>
                  </div>
                </div>
              </div>

              {callbackRequested ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-5 text-center space-y-2">
                  <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-bold text-emerald-950">
                    Callback Request Received!
                  </h3>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    Our Hyderabad team will call you back at <span className="font-semibold">{quickPhone}</span> shortly. For urgent emergencies, you can also dial directly:
                  </p>
                  <a
                    href={`tel:${BUSINESS_INFO.phonePrimaryRaw}`}
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-900 bg-white border border-emerald-300 px-3 py-1.5 rounded-md hover:bg-emerald-50 mt-1"
                  >
                    <Phone className="w-3 h-3 text-emerald-700" />
                    <span>{BUSINESS_INFO.phonePrimary}</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleQuickCallback} className="space-y-4">
                  <div>
                    <label htmlFor="quick-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-xs text-slate-400 font-mono">+91</span>
                      <input
                        id="quick-phone"
                        type="tel"
                        required
                        value={quickPhone}
                        onChange={(e) => setQuickPhone(e.target.value)}
                        placeholder="98765 43210"
                        pattern="[0-9]{10}"
                        className="w-full pl-12 pr-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:border-sky-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quick-locality" className="block text-xs font-semibold text-slate-700 mb-1">
                      Locality in Hyderabad (e.g. Gachibowli, Malakpet, Madhapur)
                    </label>
                    <input
                      id="quick-locality"
                      type="text"
                      value={quickLocality}
                      onChange={(e) => setQuickLocality(e.target.value)}
                      placeholder="Enter your area / neighborhood"
                      className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:border-sky-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Request Callback in 15 Minutes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="pt-2 text-center">
                    <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
                      <Shield className="w-3 h-3 text-slate-400" />
                      <span>Zero spam. Direct technician dispatch across Hyderabad.</span>
                    </p>
                  </div>
                </form>
              )}

              {/* Service scope mini indicator */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <a href="#gallery" className="flex items-center gap-1.5 hover:text-sky-700 transition-colors">
                  <Wrench className="w-3.5 h-3.5 text-sky-600" />
                  <span className="font-medium text-slate-700">View On-Site Work Photos →</span>
                </a>
                <span className="font-mono text-[11px] text-slate-400">
                  8 AM – 9 PM
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
