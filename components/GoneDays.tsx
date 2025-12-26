import React from 'react';
import { X, Check, Zap, Briefcase, TrendingUp } from 'lucide-react';

const GoneDays: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-black border-t border-white/5 relative overflow-hidden">
       {/* Background Effects */}
       <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-electric-900/10 via-black to-black pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <div className="text-center mb-10 md:mb-16">
          <p className="text-electric-500 font-bold tracking-widest text-[10px] md:text-sm uppercase mb-2 md:mb-4">The Arbitrage Opportunity</p>
          <h2 className="text-2xl md:text-5xl font-display font-bold text-white mb-4 md:mb-6">
            The Math is <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Broken.</span> <br/>
            (In Your Favor)
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-lg">
            Traditional production burns cash. AI prints profit. 
            See why brands are switching instantly.
          </p>
        </div>

        {/* Comparison Grid - Forced 2 Columns on Mobile */}
        <div className="grid grid-cols-2 gap-3 md:gap-8 max-w-5xl mx-auto items-stretch">
          
          {/* LEFT: The Nightmare */}
          <div className="relative group h-full">
            <div className="bg-luxury-black border border-white/10 rounded-xl overflow-hidden relative grayscale-[0.5] hover:grayscale-0 transition-all h-full flex flex-col">
              
              {/* Header Image */}
              <div className="h-24 md:h-48 relative overflow-hidden flex-shrink-0">
                <div className="absolute inset-0 bg-red-900/40 mix-blend-multiply z-10"></div>
                <img src="https://picsum.photos/seed/filmset/800/400" alt="Expensive Set" className="w-full h-full object-cover" />
                <div className="absolute bottom-2 left-3 md:bottom-4 md:left-6 z-20">
                  <h3 className="text-xs md:text-2xl font-display font-bold text-white leading-tight">Traditional</h3>
                  <p className="text-red-400 text-[9px] md:text-sm font-bold uppercase tracking-widest">Expensive & Slow</p>
                </div>
              </div>

              {/* List */}
              <div className="p-3 md:p-8 space-y-2 md:space-y-4 flex-grow">
                {[
                  { label: "Actors", cost: "$500" },
                  { label: "Location", cost: "$500" },
                  { label: "Crew", cost: "$1,500" },
                  { label: "Edits", cost: "$500" },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-gray-400 text-[10px] md:text-sm border-b border-white/5 pb-1 md:pb-2 last:border-0">
                    <span className="flex items-center gap-1"><X size={10} className="md:w-3.5 md:h-3.5 text-red-500" /> {item.label}</span>
                    <span className="font-mono text-red-400">{item.cost}</span>
                  </div>
                ))}
                
                <div className="mt-auto pt-3 border-t border-white/10">
                  <div className="text-right">
                    <p className="text-[9px] md:text-xs text-gray-500 uppercase">Cost / Video</p>
                    <p className="text-lg md:text-3xl font-bold text-white">~$3,000</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT: The AI Way */}
          <div className="relative group h-full transform z-20">
             <div className="absolute inset-0 bg-electric-500/10 blur-xl rounded-xl -z-10 animate-pulse-slow hidden md:block"></div>
             <div className="bg-luxury-black border border-electric-500/50 rounded-xl overflow-hidden relative shadow-[0_0_20px_rgba(6,182,212,0.15)] h-full flex flex-col">
              
              {/* Badge */}
              <div className="absolute top-2 right-2 md:top-4 md:right-4 z-30 bg-electric-600 text-white text-[8px] md:text-xs font-bold px-2 py-0.5 md:px-3 md:py-1 rounded shadow-lg uppercase tracking-widest">
                High Margin
              </div>

              {/* Header Image */}
              <div className="h-24 md:h-48 relative overflow-hidden flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10"></div>
                <img src="https://picsum.photos/seed/laptop/800/400" alt="AI Workflow" className="w-full h-full object-cover" />
                <div className="absolute bottom-2 left-3 md:bottom-4 md:left-6 z-20">
                  <h3 className="text-xs md:text-2xl font-display font-bold text-white leading-tight">VIZCLUB AI</h3>
                  <p className="text-electric-400 text-[9px] md:text-sm font-bold uppercase tracking-widest">The New Way</p>
                </div>
              </div>

              {/* List */}
              <div className="p-3 md:p-8 space-y-2 md:space-y-4 flex-grow">
                {[
                  { label: "Midjourney", cost: "$1.00" },
                  { label: "Runway/Veo", cost: "$3.00" },
                  { label: "Upscale", cost: "$0.50" },
                  { label: "Editing", cost: "$0.50" },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-gray-200 text-[10px] md:text-sm border-b border-white/10 pb-1 md:pb-2 last:border-0">
                    <span className="flex items-center gap-1"><Check size={10} className="md:w-3.5 md:h-3.5 text-electric-400" /> {item.label}</span>
                    <span className="font-mono text-electric-400">{item.cost}</span>
                  </div>
                ))}
                
                <div className="mt-auto pt-3 border-t border-white/10">
                  <div className="text-right">
                    <p className="text-[9px] md:text-xs text-gray-500 uppercase">Cost / Video</p>
                    <p className="text-xl md:text-4xl font-bold text-electric-400 text-glow">~$5.00</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* The Punchline */}
        <div className="mt-8 md:mt-16 text-center max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-xl p-6 md:p-8 backdrop-blur-sm">
           <h3 className="text-lg md:text-2xl font-display font-bold text-white mb-4">Here is the "Cheat Code"</h3>
           <p className="text-sm md:text-xl text-gray-300 mb-6">
             Brands happily pay <span className="text-white font-bold">$200 - $400</span> for a single video asset.
           </p>
           
           <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
             
             {/* Stat 1 */}
             <div className="text-center w-full md:w-auto flex flex-row md:flex-col justify-between md:justify-center items-center px-4 md:px-0 border-b border-white/5 md:border-0 pb-2 md:pb-0">
               <span className="text-gray-500 text-[10px] md:text-xs uppercase tracking-widest md:mb-1">Your Cost</span>
               <span className="text-lg md:text-2xl font-bold text-electric-400">~$5</span>
             </div>

             <div className="hidden md:block w-px h-12 bg-white/10"></div>

             {/* Stat 2 */}
             <div className="text-center w-full md:w-auto flex flex-row md:flex-col justify-between md:justify-center items-center px-4 md:px-0 border-b border-white/5 md:border-0 pb-2 md:pb-0">
               <span className="text-gray-500 text-[10px] md:text-xs uppercase tracking-widest md:mb-1">Client Pays</span>
               <span className="text-lg md:text-2xl font-bold text-white">$200 - $400</span>
             </div>

             <div className="hidden md:block w-px h-12 bg-white/10"></div>

             {/* Stat 3 */}
             <div className="text-center w-full md:w-auto flex flex-row md:flex-col justify-between md:justify-center items-center px-4 md:px-0">
               <div className="flex items-center gap-2">
                 <Briefcase size={14} className="text-electric-500 hidden md:block" />
                 <span className="text-gray-500 text-[10px] md:text-xs uppercase tracking-widest md:mb-1">Retainer Value</span>
               </div>
               <span className="text-xl md:text-3xl font-bold text-electric-400 text-glow">$2k - $5k<span className="text-xs md:text-sm text-gray-400 ml-1 font-normal">/mo</span></span>
             </div>

           </div>
        </div>

      </div>
    </section>
  );
};

export default GoneDays;