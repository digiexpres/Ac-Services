/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemDiagnostic } from './components/ProblemDiagnostic';
import { ServicesSection } from './components/ServicesSection';
import { ServiceGallery } from './components/ServiceGallery';
import { ProcessSection } from './components/ProcessSection';
import { BrandsCovered } from './components/BrandsCovered';
import { ServiceAreas } from './components/ServiceAreas';
import { TrustSection } from './components/TrustSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { MobileStickyBar } from './components/MobileStickyBar';
import { ServiceItem, ProblemSymptom } from './types';
import { BUSINESS_INFO } from './data/serviceData';
import { MessageSquare, Phone } from 'lucide-react';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<ServiceItem | null>(null);
  const [preselectedProblem, setPreselectedProblem] = useState<ProblemSymptom | null>(null);
  const [preselectedArea, setPreselectedArea] = useState<string | null>(null);

  const handleOpenBooking = () => {
    setPreselectedService(null);
    setPreselectedProblem(null);
    setPreselectedArea(null);
    setIsBookingOpen(true);
  };

  const handleSelectServiceForBooking = (service: ServiceItem) => {
    setPreselectedService(service);
    setPreselectedProblem(null);
    setIsBookingOpen(true);
  };

  const handleSelectProblemForBooking = (problem: ProblemSymptom) => {
    setPreselectedProblem(problem);
    setPreselectedService(null);
    setIsBookingOpen(true);
  };

  const handleOpenBookingWithArea = (area: string) => {
    setPreselectedArea(area);
    setIsBookingOpen(true);
  };

  const handleBookFromGallery = (categoryTitle: string, specificIssue: string) => {
    setPreselectedService({
      id: 'gallery-selection',
      category: 'ac',
      title: categoryTitle,
      tagline: specificIssue,
      description: '',
      keyFeatures: [],
      commonIssues: [specificIssue],
      typesHandled: [],
      estimatedTime: '45-90 mins',
    });
    setPreselectedProblem(null);
    setPreselectedArea(null);
    setIsBookingOpen(true);
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      `Hello TS A/C Services, I would like to book a service or check technician availability in Hyderabad.`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased font-sans">
      {/* Top Bar Header compliant with 3-zone contract */}
      <Header 
        onOpenBooking={handleOpenBooking} 
        onOpenCallback={handleOpenBooking} 
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero onOpenBooking={handleOpenBooking} />

        {/* 01. Problem Troubleshooter (High-intent residential diagnostics) */}
        <ProblemDiagnostic onSelectProblemForBooking={handleSelectProblemForBooking} />

        {/* 02. Core Services (AC & Appliances) */}
        <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />

        {/* 03. On-Site Service Photos Gallery & Field Case Studies */}
        <ServiceGallery onBookServiceCategory={handleBookFromGallery} />

        {/* 04. Straightforward 4-Step Process */}
        <ProcessSection />

        {/* Multi-Brand Compatibility */}
        <BrandsCovered />

        {/* 04. Hyderabad Coverage Localities */}
        <ServiceAreas onOpenBookingWithArea={handleOpenBookingWithArea} />

        {/* 05. Experience, Reliability & Local Workshop Details */}
        <TrustSection onOpenBooking={handleOpenBooking} />

        {/* 06. Frequently Asked Questions */}
        <FAQSection />

        {/* Final Conversion Action Banner */}
        <section className="py-14 bg-gradient-to-r from-sky-900 via-slate-900 to-sky-950 text-white border-t border-slate-800">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight font-display text-white">
              Need Reliable AC or Appliance Repair in Hyderabad Today?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Speak directly with an experienced technician or schedule a doorstep visit at your convenient time.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={`tel:${BUSINESS_INFO.phonePrimaryRaw}`}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-bold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg shadow-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-slate-950" />
                <span>Call {BUSINESS_INFO.phonePrimary}</span>
              </a>

              <button
                type="button"
                onClick={handleOpenBooking}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors"
              >
                <span>Book Doorstep Visit Online</span>
              </button>

              <button
                type="button"
                onClick={openWhatsApp}
                className="inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-800/80 rounded-lg transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Enquiry</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Booking and Dispatch Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedService={preselectedService}
        preselectedProblem={preselectedProblem}
        preselectedArea={preselectedArea}
      />

      {/* Floating WhatsApp Action Button for Desktop */}
      <div className="hidden md:block fixed bottom-6 right-6 z-30">
        <button
          type="button"
          onClick={openWhatsApp}
          className="group flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 px-4 rounded-full shadow-lg transition-all focus-visible:outline-2 focus-visible:outline-emerald-600 hover:scale-105"
          aria-label="Direct WhatsApp Enquiry"
        >
          <MessageSquare className="w-5 h-5 text-white" />
          <span className="text-xs font-bold tracking-tight">WhatsApp Technician</span>
        </button>
      </div>

      {/* Mobile Sticky Bar - Adheres strictly to the 15% mobile viewport cap */}
      <MobileStickyBar onOpenBooking={handleOpenBooking} />
    </div>
  );
}
