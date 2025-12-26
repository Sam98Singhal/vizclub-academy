import React from 'react';
import { Camera, Zap, BarChart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section className="py-24 bg-black border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 md:order-1 relative">
            <div className="aspect-[4/5] rounded-xl overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700 group">
               <img src="https://picsum.photos/seed/agency/800/1000" alt="Vizclub Team" className="object-cover w-full h-full" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
               <div className="absolute bottom-6 left-6">
                 <div className="bg-electric-500/20 backdrop-blur-md p-4 rounded border border-electric-500/30">
                   <p className="text-electric-400 font-display font-bold text-xl">The New Standard</p>
                   <p className="text-white text-sm">AI-Native Production</p>
                 </div>
               </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-10 -left-10 w-20 h-20 border-t-2 border-l-2 border-electric-500/30"></div>
            <div className="absolute -bottom-10 -right-10 w-20 h-20 border-b-2 border-r-2 border-electric-500/30"></div>
          </div>

          <div className="order-1 md:order-2">
            <h2 className="text-xs font-display font-bold text-electric-400 tracking-[0.2em] uppercase mb-4">About VizClub</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
              Next-Gen AI <br />
              Branding Agency.
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              We are a next-gen AI-driven branding and creative agency built for the new era of marketing. 
              Instead of expensive studios, we craft cinematic campaigns entirely powered by AI.
            </p>
            <p className="text-white font-medium text-lg border-l-4 border-electric-500 pl-6 mb-8">
              Brands hire us on retainers to deliver scroll-stopping campaigns that don’t just look good—they convert.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                  <Camera size={18} className="text-electric-500" />
                  No Studios
                </h4>
                <p className="text-gray-500 text-sm">Zero equipment overhead. 100% digital workflow.</p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                  <BarChart size={18} className="text-electric-500" />
                  High Conversion
                </h4>
                <p className="text-gray-500 text-sm">Assets designed for ROI and engagement.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;