import React, { useState } from 'react';
import { MapPin, Search, CheckCircle, Navigation, Phone } from 'lucide-react';
import { SERVICE_AREAS, BUSINESS_INFO } from '../data/serviceData';

interface ServiceAreasProps {
  onOpenBookingWithArea: (area: string) => void;
}

export const ServiceAreas: React.FC<ServiceAreasProps> = ({ onOpenBookingWithArea }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAreas = SERVICE_AREAS.filter(area =>
    area.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    area.zone.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const zones = Array.from(new Set(SERVICE_AREAS.map(a => a.zone)));

  return (
    <section id="areas" className="py-16 md:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          <div className="lg:col-span-7">
            <div className="text-xs font-semibold uppercase tracking-wider text-sky-700 mb-2">
              04. Hyderabad Coverage
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight font-display">
              Prompt Doorstep Service Across Hyderabad
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              Based in Salar Nagar with mobile technicians positioned throughout the twin cities, TS A/C Services delivers prompt service to apartments, villas, and commercial spaces across Hyderabad and Secunderabad.
            </p>
          </div>

          {/* Interactive Locality Search Input */}
          <div className="lg:col-span-5 bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-200">
            <label htmlFor="area-search" className="block text-xs font-bold text-slate-800 mb-2">
              Check Technician Availability in Your Area
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                id="area-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type your area (e.g. Gachibowli, Kukatpally, Malakpet)..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-sky-500 focus:outline-none transition-colors"
              />
            </div>
            {searchQuery && (
              <p className="text-xs text-sky-800 font-medium mt-2">
                Found {filteredAreas.length} matching localities in Hyderabad
              </p>
            )}
          </div>
        </div>

        {/* Grouped by Zone */}
        {searchQuery ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filteredAreas.length > 0 ? (
              filteredAreas.map((area) => (
                <button
                  key={area.name}
                  type="button"
                  onClick={() => onOpenBookingWithArea(area.name)}
                  className="p-3 text-left bg-slate-50 hover:bg-sky-50/70 border border-slate-200 hover:border-sky-300 rounded-lg transition-colors group flex items-start justify-between"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-900 group-hover:text-sky-900">
                      {area.name}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {area.zone}
                    </div>
                  </div>
                  <Navigation className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 shrink-0 mt-0.5" />
                </button>
              ))
            ) : (
              <div className="col-span-full py-8 text-center bg-slate-50 rounded-lg border border-slate-200">
                <MapPin className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm font-semibold text-slate-800">
                  Location not in quick list?
                </p>
                <p className="text-xs text-slate-600 max-w-md mx-auto mt-1 mb-4">
                  We service virtually all areas in Greater Hyderabad & Secunderabad. Call us directly to confirm rapid dispatch to your street.
                </p>
                <a
                  href={`tel:${BUSINESS_INFO.phonePrimaryRaw}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {BUSINESS_INFO.phonePrimary}</span>
                </a>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {zones.map((zone) => {
              const zoneAreas = SERVICE_AREAS.filter(a => a.zone === zone);
              return (
                <div
                  key={zone}
                  className="bg-slate-50 border border-slate-200/90 rounded-xl p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
                    <h3 className="text-sm font-bold text-slate-900 font-display">
                      {zone}
                    </h3>
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-sm">
                      Same-Day Available
                    </span>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {zoneAreas.map((area) => (
                      <li key={area.name}>
                        <button
                          type="button"
                          onClick={() => onOpenBookingWithArea(area.name)}
                          className="w-full text-left flex items-center gap-1.5 py-1 px-1.5 rounded hover:bg-white hover:text-sky-700 transition-colors"
                        >
                          <CheckCircle className="w-3 h-3 text-sky-600 shrink-0" />
                          <span className="truncate">{area.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 pt-3 border-t border-slate-200/60 text-right">
                    <button
                      type="button"
                      onClick={() => onOpenBookingWithArea(zoneAreas[0].name)}
                      className="text-[11px] font-bold text-sky-700 hover:text-sky-800"
                    >
                      Book service in {zone} →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
