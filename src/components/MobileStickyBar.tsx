import React from 'react';
import { Phone, Calendar, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data/serviceData';

interface MobileStickyBarProps {
  onOpenBooking: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onOpenBooking }) => {
  const openWhatsApp = () => {
    const message = encodeURIComponent(
      `Hello TS A/C Services, I need technician support for my appliance in Hyderabad.`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div 
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-lg max-h-[64px]"
      style={{ minHeight: '56px' }}
    >
      <div className="flex items-center gap-2">
        {/* Direct Call Button */}
        <a
          href={`tel:${BUSINESS_INFO.phonePrimaryRaw}`}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold text-white bg-slate-900 rounded-lg active:bg-slate-800 transition-colors whitespace-nowrap shadow-xs"
        >
          <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span>Call Now</span>
        </a>

        {/* Book Doorstep Visit */}
        <button
          type="button"
          onClick={onOpenBooking}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold text-slate-900 bg-sky-400 rounded-lg active:bg-sky-300 transition-colors whitespace-nowrap shadow-xs"
        >
          <Calendar className="w-3.5 h-3.5 shrink-0" />
          <span>Book Visit</span>
        </button>

        {/* Compact WhatsApp Button */}
        <button
          type="button"
          onClick={openWhatsApp}
          className="p-2.5 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg shrink-0"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
