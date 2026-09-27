import React, { useState } from 'react';
import { 
  Wind, 
  Sparkles, 
  Gauge, 
  Layers, 
  Refrigerator, 
  Disc, 
  Flame, 
  Clock, 
  Check, 
  ArrowRight,
  Phone
} from 'lucide-react';
import { SERVICES_LIST, BUSINESS_INFO } from '../data/serviceData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectServiceForBooking: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForBooking }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'ac' | 'appliance'>('all');

  const filteredServices = activeTab === 'all' 
    ? SERVICES_LIST 
    : SERVICES_LIST.filter(s => s.category === activeTab);

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'ac-repair':
        return <Wind className="w-5 h-5 text-sky-600" />;
      case 'ac-jet-servicing':
        return <Sparkles className="w-5 h-5 text-sky-600" />;
      case 'ac-gas-charging':
        return <Gauge className="w-5 h-5 text-sky-600" />;
      case 'ac-installation':
        return <Layers className="w-5 h-5 text-sky-600" />;
      case 'refrigerator-repair':
        return <Refrigerator className="w-5 h-5 text-sky-600" />;
      case 'washing-machine-repair':
        return <Disc className="w-5 h-5 text-sky-600" />;
      case 'microwave-geyser-chimney':
        return <Flame className="w-5 h-5 text-sky-600" />;
      default:
        return <Wind className="w-5 h-5 text-sky-600" />;
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading & Category Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-sky-700 mb-2">
              02. Professional Services
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight font-display text-balance">
              Expert AC & Home Appliance Solutions
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              Every job is performed by experienced field technicians using calibrated diagnostic gauges, proper safety protocols, and genuine spare parts.
            </p>
          </div>

          {/* Interactive Category Segmented Control */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Services ({SERVICES_LIST.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('ac')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'ac'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Air Conditioning (4)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('appliance')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'appliance'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Appliances (3)
            </button>
          </div>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, index) => {
            const isFeatured = index === 0 && activeTab === 'all';
            return (
              <div
                key={service.id}
                className={`bg-slate-50/70 border border-slate-200/90 rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-all hover:bg-white hover:border-slate-300 hover:shadow-md ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2 bg-gradient-to-br from-sky-50/40 via-white to-slate-50' : ''
                }`}
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-sky-100/70 border border-sky-200/50 flex items-center justify-center shrink-0">
                      {getServiceIcon(service.id)}
                    </div>

                    {/* Metadata with zero-pill typography */}
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{service.estimatedTime}</span>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-display">
                    {service.title}
                  </h3>
                  
                  <p className="text-xs font-medium text-sky-800 mt-1 mb-3">
                    {service.tagline}
                  </p>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Checklist of key service procedures */}
                  <div className="space-y-2 mb-6">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      What is included:
                    </div>
                    {service.keyFeatures.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-sky-600 mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Units / Types Handled */}
                  <div className="pt-3 border-t border-slate-200/60 mb-6">
                    <span className="text-[11px] font-medium text-slate-400">Units handled: </span>
                    <span className="text-xs text-slate-700 font-medium">
                      {service.typesHandled.join(' · ')}
                    </span>
                  </div>
                </div>

                {/* Card Action footer */}
                <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                  <a
                    href={`tel:${BUSINESS_INFO.phonePrimaryRaw}`}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
                    title={`Call to enquire about ${service.title}`}
                  >
                    <Phone className="w-3 h-3 text-sky-600" />
                    <span>Call Tech</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForBooking(service)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors shadow-xs"
                  >
                    <span>Book Doorstep Visit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Appliance Anchor for navigation */}
        <div id="appliances" className="pt-8" />

      </div>
    </section>
  );
};
