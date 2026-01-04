
import React from 'react';
import { PROCESS_STEPS } from '../constants';

const Process: React.FC = () => {
  return (
    <section className="py-24 bg-[#0f172a] text-white relative overflow-hidden">
      <div className="absolute inset-0 technical-grid opacity-20"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-orange-500 text-xs font-black uppercase tracking-[0.3em] mb-4 technical-font">Project Lifecycle</h2>
          <h3 className="text-3xl md:text-5xl font-black uppercase">Standard Operating Procedure</h3>
        </div>

        <div className="grid lg:grid-cols-4 gap-12">
          {PROCESS_STEPS.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connector line for desktop */}
              {index < PROCESS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-slate-700 z-0 border-t border-dashed border-slate-500"></div>
              )}
              
              <div className="relative z-10">
                <div className="w-20 h-20 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center mb-8 group-hover:bg-orange-600 group-hover:border-orange-500 transition-all duration-300 shadow-2xl">
                  {step.icon}
                </div>
                <div className="text-orange-500 font-bold mb-2 technical-font text-xs tracking-tighter">PHASE 0{index + 1}</div>
                <h4 className="text-xl font-bold mb-4 uppercase tracking-tight">{step.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-6 bg-white/5 border border-white/10 rounded-lg flex items-center justify-between">
           <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-slate-300 technical-font uppercase">Current Lead Time: 7-14 Business Days</span>
           </div>
           <span className="text-xs text-slate-500 font-bold uppercase hidden md:block">Certified accuracy to 0.001m</span>
        </div>
      </div>
    </section>
  );
};

export default Process;
