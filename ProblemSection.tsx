
import React from 'react';
import { PAIN_POINTS } from '../constants';
import { AlertCircle } from 'lucide-react';

const ProblemSection: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-orange-600 text-xs font-black uppercase tracking-[0.3em] mb-4 technical-font flex items-center">
              <AlertCircle className="w-4 h-4 mr-2" /> 
              Risk Assessment
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-[#0f172a] mb-8 uppercase leading-[1.1]">
              The hidden dangers of <br/> <span className="text-orange-600 underline decoration-slate-300">Unverified Land</span>
            </h3>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              In the Nigerian real estate market, trust is not enough. Without a SURCON-certified survey and TOPREC-approved planning, your investment is a liability.
            </p>
            
            <div className="space-y-8">
              {PAIN_POINTS.map((point, index) => (
                <div key={index} className="flex group">
                  <div className="mr-6">
                    <div className="w-12 h-12 bg-white border border-slate-200 rounded-lg flex items-center justify-center group-hover:bg-orange-600 group-hover:border-orange-600 transition-all shadow-sm">
                      {point.icon}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#0f172a] mb-2 uppercase tracking-tight">{point.title}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="aspect-square bg-slate-200 rounded-3xl overflow-hidden shadow-2xl relative">
               <img 
                 src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1000" 
                 alt="Abandoned construction" 
                 className="w-full h-full object-cover grayscale"
               />
               <div className="absolute inset-0 bg-orange-600/10 mix-blend-multiply"></div>
               <div className="absolute inset-0 technical-grid opacity-20"></div>
               
               {/* Danger Badge */}
               <div className="absolute top-8 right-8 bg-red-600 text-white px-6 py-4 rounded-xl shadow-2xl rotate-3 flex items-center animate-bounce">
               
               </div>
            </div>
            
            {/* Technical Detail Card */}
            <div className="absolute -bottom-10 -left-10 bg-[#0f172a] text-white p-8 rounded-2xl shadow-3xl max-w-xs hidden md:block">
               <p className="text-xs font-bold text-orange-500 mb-4 uppercase tracking-[0.2em] technical-font">Statutory Fact</p>
               <p className="text-sm leading-relaxed italic">"Over 40% of land disputes in Nigeria stem from inaccurate boundary definitions and lack of proper charting."</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
