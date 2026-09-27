import React from 'react';
import { PhoneCall, Navigation, Calculator, ThumbsUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data/serviceData';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Book or Call Directly',
      description: `Choose your appliance problem online or call ${BUSINESS_INFO.phonePrimary}. Tell us your address in Hyderabad and preferred time slot.`,
      icon: <PhoneCall className="w-5 h-5 text-sky-600" />,
    },
    {
      number: '02',
      title: 'Technician Arrives at Your Door',
      description: 'Our experienced technician arrives equipped with digital meters, manifold gauges, pressure pumps, and brand-compatible spares.',
      icon: <Navigation className="w-5 h-5 text-sky-600" />,
    },
    {
      number: '03',
      title: 'Diagnosis & Transparent Estimate',
      description: 'We inspect the fault, explain exactly what part failed, and provide an upfront estimate. Work begins only after your approval.',
      icon: <Calculator className="w-5 h-5 text-sky-600" />,
    },
    {
      number: '04',
      title: 'Testing & Spotless Cleanup',
      description: 'We test cooling temperatures, motor rotation, or heating cycles under load, ensure no mess is left, and verify complete satisfaction.',
      icon: <ThumbsUp className="w-5 h-5 text-sky-600" />,
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
            03. Straightforward Process
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight font-display text-white">
            How Our Doorstep Service Works
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            No confusion, no hidden fees. From the moment you contact TS A/C Services to the final cooling check, every step is transparent and professional.
          </p>
        </div>

        {/* 4 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((st) => (
            <div
              key={st.number}
              className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-6 relative flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-2xl font-bold text-sky-400/80">
                    {st.number}
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-slate-700/80 flex items-center justify-center">
                    {st.icon}
                  </div>
                </div>

                <h3 className="text-base font-bold text-white font-display mb-2">
                  {st.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {st.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-700/50 flex items-center gap-1.5 text-[11px] text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>On-site service in Hyderabad</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
