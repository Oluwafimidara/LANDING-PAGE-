
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white topo-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 border-b border-slate-200 pb-10">
          <div className="max-w-2xl">
            <h2 className="text-orange-600 text-xs font-black uppercase tracking-[0.3em] mb-4 technical-font">Technical Services</h2>
            <h3 className="text-4xl md:text-5xl font-black text-[#0f172a] leading-tight uppercase">
              Field Operations & <br/> Town Planning
            </h3>
          </div>
          <div className="mt-6 md:mt-0 text-slate-500 max-w-sm text-sm border-l-2 border-orange-500 pl-6">
            We utilize high-precision GNSS receivers and Total Stations to ensure sub-centimeter accuracy for all land definitions.
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 overflow-hidden rounded-xl shadow-2xl">
          {SERVICES.map((service, index) => (
            <div key={index} className="group relative p-10 bg-white hover:bg-slate-50 transition-all duration-300">
              <div className="mb-8 p-4 bg-slate-50 rounded-2xl w-fit group-hover:bg-orange-50 transition-colors">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-[#0f172a] mb-4 group-hover:text-orange-600 transition-colors uppercase tracking-tight">
                {service.title}
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">
                {service.description}
              </p>
              <div className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest technical-font">
                Code: SRV-0{index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
