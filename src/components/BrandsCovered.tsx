import React from 'react';
import { BRANDS_SERVICED } from '../data/serviceData';
import { Wrench } from 'lucide-react';

export const BrandsCovered: React.FC = () => {
  return (
    <section className="py-12 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="text-xs font-semibold uppercase tracking-wider text-sky-700 mb-1">
            Multi-Brand Compatibility
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
            Major Brands Serviced & Repaired
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Our Hyderabad technicians have 20+ years hands-on experience handling all Indian and international HVAC & appliance brands.
          </p>
        </div>

        {/* Brand Grid with clean editorial layout */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {BRANDS_SERVICED.map((brand) => (
            <div
              key={brand}
              className="bg-white border border-slate-200/80 rounded-lg py-3 px-4 text-center shadow-2xs hover:border-sky-300 transition-colors"
            >
              <span className="text-xs font-bold text-slate-800 tracking-tight font-display">
                {brand}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
          <Wrench className="w-3.5 h-3.5 text-sky-600" />
          <span>Don't see your brand listed? We service all standard residential and commercial systems across Hyderabad.</span>
        </div>
      </div>
    </section>
  );
};
