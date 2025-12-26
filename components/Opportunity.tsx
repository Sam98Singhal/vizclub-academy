import React from 'react';
import { TrendingUp, DollarSign, Clock, Zap } from 'lucide-react';

const Opportunity: React.FC = () => {
  return (
    <section className="py-10 md:py-24 bg-black relative border-b border-white/5">
       <div className="container mx-auto px-4 md:px-6">
         
         <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-12 mb-8 md:mb-16">
            {/* Left: Copy */}
            <div className="flex-1 text-center lg:text-left">
                <p className="text-electric-500 font-bold tracking-widest text-[10px] md:text-sm uppercase mb-2 md:mb-4">The Opportunity</p>
                <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4 md:mb-6 leading-tight">
                  The AI Visual Revolution is <span className="text-electric-500">Happening Now.</span>
                </h2>
                <p className="text-gray-400 text-sm md:text-lg leading-relaxed mb-6 md:mb-8 max-w-xl mx-auto lg:mx-0">
                  Brands are scrambling for creators who can deliver stunning AI visuals. 
                  The window for early adopters is closing fast.
                </p>
                <div className="inline-block bg-white/5 border border-white/10 p-3 md:p-4 rounded-lg">
                    <p className="text-white text-xs md:text-base">
                      <span className="text-electric-500 font-bold">Warning:</span> In 12 months, this will be table stakes. Master it <span className="italic">now</span>.
                    </p>
                </div>
            </div>

            {/* Right: Stats */}
            <div className="flex-1 w-full">
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                    {[
                      { icon: TrendingUp, val: "340%", label: "Demand Increase" },
                      { icon: DollarSign, val: "$2.4B", label: "Market Size '26" },
                      { icon: Clock, val: "10x", label: "Faster Delivery" },
                      { icon: Zap, val: "73%", label: "Brand Adoption" }
                    ].map((stat, i) => (
                      <div key={i} className="bg-white/5 border border-white/10 p-3 md:p-6 rounded-xl text-center hover:border-electric-500/30 transition-colors">
                        <stat.icon className="mx-auto text-electric-500 mb-1 md:mb-2 w-4 h-4 md:w-5 md:h-5" />
                        <h3 className="text-xl md:text-3xl font-display font-bold text-white mb-0.5 md:mb-1">{stat.val}</h3>
                        <p className="text-gray-500 text-[9px] md:text-xs uppercase tracking-wide">{stat.label}</p>
                      </div>
                    ))}
                </div>
            </div>
         </div>

         {/* Brands Strip */}
         <div className="pt-6 md:pt-10 border-t border-white/5 text-center">
            <p className="text-gray-600 text-[10px] md:text-xs uppercase tracking-[0.2em] mb-4 md:mb-8">Trusted by Global Visionaries</p>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                {["NIKE", "COCA-COLA", "VOGUE", "NETFLIX", "TESLA", "LVMH"].map((brand, i) => (
                    <span key={i} className="text-base md:text-2xl font-display font-bold text-white cursor-default hover:text-electric-500 transition-colors">{brand}</span>
                ))}
            </div>
         </div>

       </div>
    </section>
  );
};

export default Opportunity;