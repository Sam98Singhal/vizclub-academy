import React from 'react';
import { Check, ShieldCheck, ArrowRight } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-12 md:py-16 bg-black relative flex items-center justify-center min-h-[80vh]">
       {/* Background Grid */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto glass-card border-t-4 border-t-electric-500 rounded-3xl p-6 md:p-10 text-center shadow-[0_0_50px_rgba(6,182,212,0.1)]">
          
          <h2 className="text-2xl md:text-4xl font-display font-bold text-white mb-4">
            Your New Career Costs Less <br/> Than A Dinner.
          </h2>

          <div className="flex flex-col items-center justify-center gap-1 mb-6">
            <span className="text-gray-500 line-through text-base">Value $1,497</span>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl md:text-6xl font-bold text-white tracking-tighter">$99</span>
              <span className="text-gray-400 text-lg">USD</span>
            </div>
            <span className="text-electric-400 text-xs font-bold uppercase tracking-widest bg-electric-500/10 px-2 py-1 rounded mt-1">One-Time Payment</span>
          </div>

          <div className="bg-black/40 rounded-xl p-6 mb-8 text-left border border-white/5">
            <div className="grid md:grid-cols-2 gap-x-4 gap-y-3">
              {[
                "The Master AI Video Course",
                "Agency Business Blueprint",
                "Director AI Bot (Bonus)",
                "Global Community Access",
                "Weekly Updates",
                "Commercial Rights"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-electric-500/20 flex items-center justify-center flex-shrink-0">
                    <Check size={12} className="text-electric-400" />
                  </div>
                  <span className="text-gray-200 font-medium text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <a 
            href="https://buy.stripe.com/eVq00i2NP7wu7xC5q66Na02" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full md:w-auto px-10 py-4 bg-white text-black font-bold text-lg rounded hover:bg-electric-400 transition-all duration-300 group mb-4 mx-auto"
          >
             <span className="flex items-center justify-center gap-2 uppercase tracking-wide font-display">
                JOIN VIZCLUB
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
          </a>

          <div className="flex items-center justify-center gap-2 text-gray-500 text-xs">
            <ShieldCheck size={14} />
            <span>14-Day Money Back Guarantee. Instant Access.</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;