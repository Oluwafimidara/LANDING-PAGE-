
import React from 'react';
import { ShieldCheck } from 'lucide-react';

const TrustBadges: React.FC = () => {
  return (
    <div className="bg-slate-50 border-b border-slate-200 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center space-x-3">
             <div className="bg-blue-900 text-white p-2 rounded-lg">
                <ShieldCheck className="w-6 h-6" />
             </div>
             <div>
                <span className="block text-slate-900 font-bold leading-tight">Accredited Professionals</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">Standardized Compliance</span>
             </div>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-80 grayscale hover:grayscale-0 transition-all">
            <div className="flex flex-col items-center">
               <span className="text-2xl font-black text-slate-800 tracking-tighter">TOPREC</span>
               <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Reg No. TP:1248</span>
            </div>
            <div className="flex flex-col items-center">
               <span className="text-2xl font-black text-slate-800 tracking-tighter">SURCON</span>
               <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Certified Firm</span>
            </div>
            <div className="flex flex-col items-center">
               <span className="text-2xl font-black text-slate-800 tracking-tighter">OSUN STATE</span>
               <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Licensed Practice</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustBadges;
