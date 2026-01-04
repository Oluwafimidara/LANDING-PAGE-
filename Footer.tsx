
import React from 'react';
import { MapPin, Clock, Mail, Globe } from 'lucide-react';
import { BUSINESS_NAME, LOCATION, PHONE_NUMBER } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200 topo-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <div className="flex flex-col mb-8">
              <span className="text-xl font-black text-[#0f172a] tracking-tighter leading-none uppercase">
                {BUSINESS_NAME}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-orange-600 font-black mt-2 technical-font">
                Certified Practice
              </span>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Nigeria's premier firm for high-precision land surveying and town planning. Registered with TOPREC and SURCON to ensure your assets are legally protected.
            </p>
          </div>

          <div>
            <h4 className="text-[#0f172a] font-black uppercase tracking-widest text-xs mb-8 technical-font">Base Operations</h4>
            <ul className="space-y-6">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-orange-600 mr-4 shrink-0" />
                <span className="text-sm text-slate-600 leading-relaxed">
                  {LOCATION}
                </span>
              </li>
              <li className="flex items-center">
                <Clock className="w-5 h-5 text-orange-600 mr-4" />
                <span className="text-sm text-slate-600 font-medium">
                  07:00 - 17:00 (Mon - Fri)
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#0f172a] font-black uppercase tracking-widest text-xs mb-8 technical-font">Areas of Service</h4>
            <ul className="grid grid-cols-1 gap-3">
              {['Osogbo, Osun State', 'Port Harcourt, Rivers', 'Obafemi Owode', 'South-West Nigeria'].map(item => (
                <li key={item} className="flex items-center text-sm text-slate-600 group cursor-default">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[#0f172a] font-black uppercase tracking-widest text-xs mb-8 technical-font">Verification</h4>
            <div className="space-y-4">
               <div className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Registered Firm</p>
                  <p className="text-xs font-bold text-slate-800">SURCON COUNCIL OF NIGERIA</p>
               </div>
               <div className="flex items-center space-x-4 text-slate-400">
                  <Globe className="w-5 h-5" />
                  <Mail className="w-5 h-5" />
               </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-slate-500 uppercase font-black technical-font tracking-widest">
            © {new Date().getFullYear()} {BUSINESS_NAME}. ACCREDITED SURVEYING PRACTICE.
          </p>
          <div className="flex space-x-8">
            <a href="#" className="text-[10px] font-black text-slate-400 uppercase hover:text-orange-600 transition-colors technical-font tracking-widest">Legal Registry</a>
            <a href="#" className="text-[10px] font-black text-slate-400 uppercase hover:text-orange-600 transition-colors technical-font tracking-widest">Data Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
