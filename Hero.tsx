
import React from 'react';
import { Crosshair, ArrowRight, Star, MapPin } from 'lucide-react';
import { WHATSAPP_LINK, PHONE_NUMBER } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-[#0f172a] overflow-hidden min-h-[85vh] flex items-center">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 opacity-40">
         <img 
           src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000" 
           alt="Construction site surveying" 
           className="w-full h-full object-cover"
         />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/90 to-transparent z-1"></div>
      <div className="absolute inset-0 technical-grid z-2"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-start">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-widest mb-8 technical-font">
          <Crosshair className="w-3.5 h-3.5 mr-2" />
          Precision Engineering & Land Surveying
        </div>
        
        <h1 className="text-4xl md:text-7xl font-black text-white leading-[1.1] mb-6 max-w-4xl uppercase">
          Certified <span className="text-orange-500">Validation</span> <br/> 
          for your Real Estate
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed font-light">
          Professional surveyors & town planners helping developers, investors and homeowners avoid land fraud in <span className="text-white font-medium">Osogbo</span> and <span className="text-white font-medium">Port Harcourt</span>.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a 
            href={WHATSAPP_LINK}
            className="flex items-center justify-center bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-xl hover:shadow-orange-600/20 active:scale-95"
          >
            WhatsApp Consultation
            <ArrowRight className="ml-2 w-5 h-5" />
          </a>
          <a 
            href={`tel:${PHONE_NUMBER}`}
            className="flex items-center justify-center bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 px-8 py-4 rounded-lg font-bold text-lg transition-all active:scale-95"
          >
            Direct Call
          </a>
        </div>

        <div className="mt-16 flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-12">
          <div className="flex items-center space-x-4">
           
            <div className="text-white text-sm">
              <span className="font-bold block">100+ Secured Projects</span>
              <span className="text-slate-400">across Nigeria</span>
            </div>
          </div>
          <div className="h-10 w-px bg-slate-700 hidden md:block"></div>
          <div className="flex items-center space-x-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-orange-500 fill-current" />
              ))}
            </div>
            <span className="text-white text-sm font-bold">5.0 <span className="text-slate-500 font-normal">Google Reviews</span></span>
          </div>
        </div>
      </div>

      {/* Decorative Viewfinder Corners */}
      <div className="absolute top-10 left-10 w-20 h-20 border-t-2 border-l-2 border-orange-500/30 pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-20 h-20 border-b-2 border-r-2 border-orange-500/30 pointer-events-none"></div>
    </section>
  );
};

export default Hero;
