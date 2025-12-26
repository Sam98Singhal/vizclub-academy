import React from 'react';
import { X, Check, Globe } from 'lucide-react';

const Comparison: React.FC = () => {
  return (
    <section className="py-24 bg-luxury-black relative">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            The Old Model is Dead. <br />
            <span className="text-electric-500">The AI Authority is King.</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Stop competing for low-paying local gigs. Position yourself as a premium authority 
            and serve high-ticket clients worldwide from your laptop.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Old Way */}
          <div className="glass-card p-8 md:p-12 rounded-2xl relative overflow-hidden group border-red-500/20 opacity-80 hover:opacity-100 transition-opacity">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <X size={120} className="text-red-500" />
            </div>
            <h3 className="text-2xl font-display font-bold text-red-500 mb-6 uppercase tracking-widest">
              Traditional Provider
            </h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <X className="text-red-500 mt-1 flex-shrink-0" size={18} />
                <span>Geographically Limited (Local clients only)</span>
              </li>
              <li className="flex items-start gap-3">
                <X className="text-red-500 mt-1 flex-shrink-0" size={18} />
                <span>Heavy Overhead (Expensive gear & studio)</span>
              </li>
              <li className="flex items-start gap-3">
                <X className="text-red-500 mt-1 flex-shrink-0" size={18} />
                <span>Low Perceived Value (Commoditized services)</span>
              </li>
              <li className="flex items-start gap-3">
                <X className="text-red-500 mt-1 flex-shrink-0" size={18} />
                <span>Slow Scalability (Trading time for money)</span>
              </li>
            </ul>
          </div>

          {/* New Way - VIZCLUB */}
          <div className="glass-card p-8 md:p-12 rounded-2xl relative overflow-hidden border-electric-500/30 neon-glow">
             <div className="absolute top-0 right-0 p-4 opacity-10">
              <Globe size={120} className="text-electric-500" />
            </div>
            <h3 className="text-2xl font-display font-bold text-electric-400 mb-6 uppercase tracking-widest">
              VIZCLUB Authority
            </h3>
            <ul className="space-y-4 text-gray-200">
              <li className="flex items-start gap-3">
                <Check className="text-electric-400 mt-1 flex-shrink-0" size={18} />
                <span className="font-semibold">Unlimited Reach (Work with anyone)</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="text-electric-400 mt-1 flex-shrink-0" size={18} />
                <span className="font-semibold">Digital Leverage (Infinite reproduction)</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="text-electric-400 mt-1 flex-shrink-0" size={18} />
                <span className="font-semibold">High Authority (Command premium rates)</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="text-electric-400 mt-1 flex-shrink-0" size={18} />
                <span className="font-semibold">Instant Fulfillment</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Comparison;