import React from 'react';
import { ShieldCheck, Award, Wrench, Clock, MapPin, Phone, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data/serviceData';

interface TrustSectionProps {
  onOpenBooking: () => void;
}

export const TrustSection: React.FC<TrustSectionProps> = ({ onOpenBooking }) => {
  const openWhatsApp = () => {
    const message = encodeURIComponent(
      `Hello TS A/C Services, I would like to enquire about your repair services in Hyderabad.`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <section id="about" className="py-16 md:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Brand Story & Real Hands-on Track Record */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-sky-700 mb-2">
                05. Experience & Reliability
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight font-display text-balance">
                20+ Years of Hands-On Field Experience in Hyderabad
              </h2>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Air conditioners and modern home appliances are complex thermodynamic and electronic machines. When a compressor shuts off or a PCB board glitches, you need someone who understands the exact circuitry and refrigerant dynamics—not a casual handyman.
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              At <strong className="text-slate-900 font-semibold">TS A/C Services</strong>, our technicians have spent more than two decades servicing residential homes, apartments, and local commercial establishments across Hyderabad. We believe in accurate troubleshooting, fair estimates, and clean workmanship.
            </p>

            {/* Core Values / Work Ethic */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-white border border-slate-200 rounded-lg">
                <div className="w-8 h-8 rounded-md bg-sky-50 text-sky-700 flex items-center justify-center mb-2">
                  <Wrench className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  Diagnostic First Approach
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  We verify capacitors, voltages, and gas pressures before suggesting any spare part replacement.
                </p>
              </div>

              <div className="p-4 bg-white border border-slate-200 rounded-lg">
                <div className="w-8 h-8 rounded-md bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  Upfront Transparent Quote
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  No hidden charges. You receive a clear cost estimate and approve it before the technician touches a tool.
                </p>
              </div>

              <div className="p-4 bg-white border border-slate-200 rounded-lg">
                <div className="w-8 h-8 rounded-md bg-amber-50 text-amber-700 flex items-center justify-center mb-2">
                  <Clock className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  Prompt Doorstep Arrival
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Technicians stationed across Hyderabad ensuring prompt attendance to your cooling emergencies.
                </p>
              </div>

              <div className="p-4 bg-white border border-slate-200 rounded-lg">
                <div className="w-8 h-8 rounded-md bg-purple-50 text-purple-700 flex items-center justify-center mb-2">
                  <Award className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  Genuine Compatible Spares
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  We use quality copper pipes, silver brazing, and reliable components matching manufacturer specs.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`tel:${BUSINESS_INFO.phonePrimaryRaw}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-sky-400" />
                <span>Call {BUSINESS_INFO.phonePrimary}</span>
              </a>

              <button
                type="button"
                onClick={openWhatsApp}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp Us</span>
              </button>
            </div>
          </div>

          {/* Right Column: Local Workshop & Transparency Card */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-5">
                <span className="text-xs font-mono text-slate-400">
                  Business Location & Contact Information
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-1 font-display">
                  TS A/C Services
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Serving residential homes, apartments, and businesses across Hyderabad & Secunderabad
                </p>
              </div>

              {/* Verified Business Details from tsacservices.in */}
              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900">Workshop & Service Hub</div>
                    <div className="text-slate-600 text-xs mt-0.5">{BUSINESS_INFO.address}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900">Direct Contact Number</div>
                    <div className="text-slate-600 text-xs mt-0.5">
                      <a href={`tel:${BUSINESS_INFO.phonePrimaryRaw}`} className="text-sky-700 font-bold hover:underline text-sm">
                        {BUSINESS_INFO.phonePrimary}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900">Operating Working Hours</div>
                    <div className="text-slate-600 text-xs mt-0.5">{BUSINESS_INFO.hours}</div>
                  </div>
                </div>
              </div>

              {/* Service Commitments Box */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-xs text-slate-700 space-y-2">
                <div className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                  What to Expect on Every Call:
                </div>
                <ul className="space-y-1.5 text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
                    <span>Direct conversation with knowledgeable technicians who understand HVAC faults.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
                    <span>Exact time-window confirmation for your home visit.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
                    <span>Clean service execution with floor protection and waste cleanup.</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={onOpenBooking}
                className="w-full py-3 px-4 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-xs transition-colors text-center"
              >
                Schedule Doorstep Service in Hyderabad
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
