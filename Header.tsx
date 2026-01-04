
import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_NAME, WHATSAPP_LINK, PHONE_NUMBER } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex flex-col">
            <span className="text-xl font-bold text-blue-900 tracking-tight leading-none">
              {BUSINESS_NAME}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mt-1">
              Certified Surveyors & Town Planners
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <a href={`tel:${+2348136596976}`} className="flex items-center text-slate-700 hover:text-blue-800 font-medium transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </a>
            <a 
              href={'https://wa.link/g03p5u'}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg font-semibold flex items-center transition-all shadow-md active:scale-95"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </a>
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <a href={`tel:${+2348136596976}`} className="p-2 text-blue-900 border border-slate-200 rounded-lg">
              <Phone className="w-5 h-5" />
            </a>
            <a href={'https://wa.link/g03p5u'} target="_blank" rel="noopener noreferrer" className="p-2 bg-green-600 text-white rounded-lg">
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
