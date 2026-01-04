
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-900 text-sm font-bold uppercase tracking-widest mb-3">Client Success</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Trusted by Developers & Homeowners</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div key={index} className="relative bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <Quote className="absolute top-4 right-4 text-slate-200 w-12 h-12" />
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 italic mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div>
                <p className="font-bold text-slate-900">{testimonial.author}</p>
                <p className="text-xs text-slate-500">Verified Client</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-50 rounded-full text-blue-700 text-sm font-semibold border border-blue-100">
            <img 
              src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" 
              alt="Google" 
              className="h-4 mr-2"
            />
            <span>5.0 Star Rating from 11 Reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
