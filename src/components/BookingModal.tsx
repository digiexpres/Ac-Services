import React, { useState, useEffect } from 'react';
import { X, Calendar, Phone, CheckCircle, MessageSquare, Clock, MapPin, Wrench } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_LIST } from '../data/serviceData';
import { BookingFormData, ServiceItem, ProblemSymptom } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: ServiceItem | null;
  preselectedProblem?: ProblemSymptom | null;
  preselectedArea?: string | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedService,
  preselectedProblem,
  preselectedArea,
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    phone: '',
    serviceCategory: 'AC Repair & Diagnostics',
    specificIssue: '',
    preferredDate: '',
    preferredTimeSlot: 'Same-Day (Earliest Available)',
    addressLocality: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({
        ...prev,
        serviceCategory: preselectedService.title,
        specificIssue: preselectedService.commonIssues[0] || '',
      }));
    } else if (preselectedProblem) {
      setFormData(prev => ({
        ...prev,
        serviceCategory: `${preselectedProblem.appliance} Repair`,
        specificIssue: preselectedProblem.title,
      }));
    }

    if (preselectedArea) {
      setFormData(prev => ({
        ...prev,
        addressLocality: preselectedArea,
      }));
    }

    // Default date to today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split('T')[0];
    setFormData(prev => ({ ...prev, preferredDate: today }));
  }, [preselectedService, preselectedProblem, preselectedArea, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) return;
    setSubmitted(true);
  };

  const handleSendToWhatsApp = () => {
    const text = encodeURIComponent(
      `*New Service Booking - TS A/C Services*\n\n` +
      `*Name:* ${formData.fullName}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Service:* ${formData.serviceCategory}\n` +
      `*Issue:* ${formData.specificIssue || 'Inspection required'}\n` +
      `*Locality in Hyd:* ${formData.addressLocality || 'Hyderabad'}\n` +
      `*Preferred Slot:* ${formData.preferredDate} (${formData.preferredTimeSlot})\n` +
      (formData.notes ? `*Notes:* ${formData.notes}\n` : '') +
      `\nPlease confirm technician availability.`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative bg-white rounded-2xl shadow-xl max-w-lg w-full overflow-hidden border border-slate-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <img
              src="/tsacserviceslogo.png"
              alt="TS A/C Services"
              className="w-10 h-10 object-contain shrink-0"
            />
            <div>
              <h2 id="booking-modal-title" className="text-base font-bold text-slate-900 font-display">
                Book a Doorstep Technician
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                TS A/C Services · Serving All Localities in Hyderabad
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900 font-display">
                  Booking Request Submitted!
                </h3>
                <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-slate-900">{formData.fullName}</span>. Our technician will call you at <span className="font-semibold text-slate-900">{formData.phone}</span> to confirm your slot for <span className="font-semibold text-slate-900">{formData.addressLocality || 'Hyderabad'}</span>.
                </p>
              </div>

              {/* Instant WhatsApp bridge for speed */}
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-left space-y-3">
                <div className="text-xs font-semibold text-emerald-950 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  <span>Need instant WhatsApp response?</span>
                </div>
                <p className="text-xs text-emerald-800">
                  Send your booking details directly to our WhatsApp service line for rapid technician coordination:
                </p>
                <button
                  type="button"
                  onClick={handleSendToWhatsApp}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send to WhatsApp ({BUSINESS_INFO.phonePrimary})</span>
                </button>
              </div>

              <div className="pt-2 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  Close Window
                </button>
                <a
                  href={`tel:${BUSINESS_INFO.phonePrimaryRaw}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-sky-400" />
                  <span>Call Us Now</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Service Type */}
              <div>
                <label htmlFor="service-type" className="block text-xs font-bold text-slate-700 mb-1">
                  Required Service / Appliance <span className="text-rose-500">*</span>
                </label>
                <select
                  id="service-type"
                  required
                  value={formData.serviceCategory}
                  onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:border-sky-500 focus:outline-none"
                >
                  {SERVICES_LIST.map(s => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                  <option value="General Appliance Inspection">Other Home Appliance Inspection</option>
                </select>
              </div>

              {/* Observed Issue */}
              <div>
                <label htmlFor="specific-issue" className="block text-xs font-bold text-slate-700 mb-1">
                  Specific Problem / Symptom
                </label>
                <input
                  id="specific-issue"
                  type="text"
                  value={formData.specificIssue}
                  onChange={(e) => setFormData({ ...formData, specificIssue: e.target.value })}
                  placeholder="e.g. AC not cooling, water leakage, strange noise, gas refill"
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:border-sky-500 focus:outline-none"
                />
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="customer-name" className="block text-xs font-bold text-slate-700 mb-1">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Ramesh Reddy"
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="customer-phone" className="block text-xs font-bold text-slate-700 mb-1">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                    pattern="[0-9]{10}"
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:border-sky-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Locality in Hyderabad */}
              <div>
                <label htmlFor="customer-locality" className="block text-xs font-bold text-slate-700 mb-1">
                  Locality / Street in Hyderabad <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    id="customer-locality"
                    type="text"
                    required
                    value={formData.addressLocality}
                    onChange={(e) => setFormData({ ...formData, addressLocality: e.target.value })}
                    placeholder="e.g. Gachibowli, Flat 302, Green Meadows"
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:border-sky-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="booking-date" className="block text-xs font-bold text-slate-700 mb-1">
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      id="booking-date"
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="booking-slot" className="block text-xs font-bold text-slate-700 mb-1">
                    Time Preference
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <select
                      id="booking-slot"
                      value={formData.preferredTimeSlot}
                      onChange={(e) => setFormData({ ...formData, preferredTimeSlot: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:border-sky-500 focus:outline-none"
                    >
                      <option value="Same-Day (Earliest Available)">Same-Day (Earliest)</option>
                      <option value="Morning (8:00 AM – 12:00 PM)">Morning (8 AM – 12 PM)</option>
                      <option value="Afternoon (12:00 PM – 4:00 PM)">Afternoon (12 PM – 4 PM)</option>
                      <option value="Evening (4:00 PM – 8:00 PM)">Evening (4 PM – 8 PM)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-4 text-xs sm:text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Wrench className="w-4 h-4" />
                  <span>Confirm Doorstep Booking Request</span>
                </button>
              </div>

              <p className="text-[11px] text-center text-slate-500">
                Technician contacts you before departure to confirm the visit time. Upfront estimate guaranteed.
              </p>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
