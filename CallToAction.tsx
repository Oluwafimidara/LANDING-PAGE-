
import React from 'react';
import { MessageCircle, Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { WHATSAPP_LINK, PHONE_NUMBER } from '../constants';

const CallToAction: React.FC = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0f172a] rounded-3xl overflow-hidden relative shadow-3xl border-4 border-orange-600/20">
          <div className="absolute inset-0 technical-grid opacity-30"></div>
          
          <div className="relative z-10 px-8 py-16 md:px-24 md:py-24 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="text-center lg:text-left">
               <div className="inline-flex items-center space-x-2 text-orange-500 mb-4">
                  <ShieldCheck className="w-5 h-5" />
                  <span className="text-xs font-black uppercase tracking-widest technical-font">100% Legal Protection</span>
               </div>
               <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight uppercase max-w-xl">
                 Secure your site <br/> before you build.
               </h2>
               <p className="text-slate-400 text-lg max-w-lg">
                 Land fraud is avoidable. Our technical validation provides the proof you need to build with confidence.
               </p>
            </div>

            <div className="flex flex-col gap-4 w-full sm:w-auto min-w-[320px]">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-5 rounded-lg font-black text-lg flex items-center justify-center transition-all shadow-xl active:scale-95 uppercase tracking-tight"
              >
                <MessageCircle className="w-6 h-6 mr-3" />
                WhatsApp Chat
              </a>
              <a 
                href={`tel:${PHONE_NUMBER}`}
                className="bg-white hover:bg-slate-100 text-[#0f172a] px-8 py-5 rounded-lg font-black text-lg flex items-center justify-center transition-all shadow-lg active:scale-95 uppercase tracking-tight"
              >
                <Phone className="w-5 h-5 mr-3" />
                Call Expert
              </a>
              <p className="text-center text-slate-500 text-xs mt-2 technical-font uppercase">Office Opening: 07:00 HRS GMT+1</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
