import React, { useState } from 'react';
import { AlertCircle, Wrench, ArrowRight, Phone, Check, ShieldAlert } from 'lucide-react';
import { PROBLEM_DIAGNOSTICS, BUSINESS_INFO } from '../data/serviceData';
import { ProblemSymptom } from '../types';

interface ProblemDiagnosticProps {
  onSelectProblemForBooking: (problem: ProblemSymptom) => void;
}

export const ProblemDiagnostic: React.FC<ProblemDiagnosticProps> = ({ onSelectProblemForBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProblemId, setActiveProblemId] = useState<string>(PROBLEM_DIAGNOSTICS[0].id);

  const categories = ['All', 'Air Conditioner', 'Refrigerator', 'Washing Machine', 'Geyser'];

  const filteredProblems = selectedCategory === 'All'
    ? PROBLEM_DIAGNOSTICS
    : PROBLEM_DIAGNOSTICS.filter(p => p.appliance === selectedCategory);

  const activeProblem = PROBLEM_DIAGNOSTICS.find(p => p.id === activeProblemId) || PROBLEM_DIAGNOSTICS[0];

  return (
    <section id="diagnostics" className="py-16 md:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-semibold uppercase tracking-wider text-sky-700 mb-2">
            01. Interactive Troubleshooter
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight font-display">
            What Problem Is Your Appliance Experiencing?
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Select your symptom below to see the common technical cause and how our Hyderabad service team resolves it on-site.
          </p>

          {/* Interactive filter control */}
          <div className="flex flex-wrap items-center gap-1.5 mt-6 p-1 bg-slate-200/70 rounded-lg max-w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  const firstMatching = cat === 'All'
                    ? PROBLEM_DIAGNOSTICS[0]
                    : PROBLEM_DIAGNOSTICS.find(p => p.appliance === cat);
                  if (firstMatching) setActiveProblemId(firstMatching.id);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Master-Detail Diagnostic Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* List of Symptoms */}
          <div className="lg:col-span-5 space-y-2">
            {filteredProblems.map((prob) => {
              const isActive = prob.id === activeProblemId;
              return (
                <button
                  key={prob.id}
                  type="button"
                  onClick={() => setActiveProblemId(prob.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all border text-sm ${
                    isActive
                      ? 'bg-white border-sky-500 shadow-sm ring-1 ring-sky-500/20'
                      : 'bg-white/70 hover:bg-white border-slate-200/80 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-medium text-slate-400">
                        {prob.appliance}
                      </div>
                      <div className={`font-semibold mt-0.5 leading-snug ${isActive ? 'text-sky-950' : 'text-slate-800'}`}>
                        {prob.title}
                      </div>
                    </div>
                    <span className="text-xs font-mono shrink-0 text-slate-400 mt-1">
                      {isActive ? '→' : '+'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Diagnostic Detail Card */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100">
              <div>
                <span className="text-xs font-medium text-slate-500">
                  Diagnosis Details · {activeProblem.appliance}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5 font-display">
                  {activeProblem.title}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                <span>{activeProblem.urgency}</span>
              </div>
            </div>

            {/* Description */}
            <div className="py-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Observed Symptom
              </h4>
              <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100">
                "{activeProblem.symptom}"
              </p>
            </div>

            {/* Possible Causes */}
            <div className="py-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Typical Technical Root Causes
              </h4>
              <ul className="space-y-2">
                {activeProblem.possibleCauses.map((cause, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-600 mt-1.5 shrink-0" />
                    <span>{cause}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Doorstep Resolution */}
            <div className="mt-5 p-4 rounded-xl bg-sky-50/60 border border-sky-100">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-sky-950">
                    How TS A/C Technicians Fix This
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                    {activeProblem.ourAction}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldAlert className="w-4 h-4 text-emerald-600" />
                <span>Upfront inspection estimate before any spare part replacement</span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`tel:${BUSINESS_INFO.phonePrimaryRaw}`}
                  className="px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-sky-600" />
                  <span>Call Us</span>
                </a>

                <button
                  type="button"
                  onClick={() => onSelectProblemForBooking(activeProblem)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
                >
                  <span>Book Technician for This</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
