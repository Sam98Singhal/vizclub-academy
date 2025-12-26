import React from 'react';
import { Briefcase, Globe, DollarSign, Crown } from 'lucide-react';

const BusinessModule: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Golden/Premium Background Vibe */}
      <div className="absolute inset-0 bg-gradient-to-b from-yellow-900/10 via-black to-black z-0"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto border border-yellow-500/30 rounded-3xl p-1 bg-gradient-to-br from-yellow-500/20 to-transparent">
          <div className="bg-luxury-black rounded-[20px] p-8 md:p-16 overflow-hidden relative">
            
            {/* Decorative Gold Glow */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-yellow-500/20 blur-[80px] rounded-full pointer-events-none"></div>

            <div className="text-center mb-12">
               <span className="inline-block py-1 px-3 rounded border border-yellow-500/50 text-yellow-500 text-xs font-display tracking-widest uppercase mb-4">
                 Module 6: The Agency Blueprint
               </span>
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                 Build Unrivaled Authority. <br/>
                 <span className="text-yellow-400">Command High-Ticket Rates.</span>
               </h2>
               <p className="text-gray-400 max-w-lg mx-auto">
                 We don't just teach tools. We teach you how to position yourself as a high-end creative partner for major brands.
               </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  icon: Crown,
                  title: "Authority Positioning",
                  desc: "How to structure your portfolio to look like a specialized expert, not a generalist freelancer."
                },
                {
                  icon: Globe,
                  title: "High-Ticket Client Acquisition",
                  desc: "The exact outreach systems to bypass gatekeepers and land contracts in top-tier markets."
                },
                {
                  icon: DollarSign,
                  title: "Value-Based Pricing",
                  desc: "Stop charging per hour. Learn value-based pricing to command $5,000 - $15,000 per project."
                },
                {
                  icon: Briefcase,
                  title: "The One-Person Agency",
                  desc: "Automate delivery and administration so you can handle 5x the clients with zero employees."
                }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start group">
                  <div className="w-12 h-12 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-500/20 transition-colors">
                    <item.icon className="text-yellow-500" size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessModule;