import React from 'react';
import { Globe } from 'lucide-react';

const SocialProofStrip: React.FC = () => {
  return (
    <section className="bg-black py-8 border-b border-white/5 relative z-20">
      <div className="container mx-auto px-6 flex flex-col items-center justify-center gap-6">
        
        {/* Avatar Stack */}
        <div className="flex items-center -space-x-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-black overflow-hidden grayscale hover:grayscale-0 transition-all duration-300 z-10 relative">
              <img 
                src={`https://picsum.photos/seed/creator${i}/100/100`} 
                alt="Creator" 
                className="w-full h-full object-cover" 
              />
            </div>
          ))}
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-black bg-white/5 flex items-center justify-center backdrop-blur-sm z-20 relative">
            <span className="text-electric-400 text-xs font-bold font-display">+1k</span>
          </div>
        </div>

        {/* Text */}
        <div className="flex items-center gap-3 text-sm md:text-base tracking-widest uppercase">
          <Globe className="text-electric-500 w-4 h-4 md:w-5 md:h-5" />
          <span className="text-gray-500">Creators Building Influence in <span className="text-white font-bold ml-1">40+ Countries</span></span>
        </div>

      </div>
    </section>
  );
};

export default SocialProofStrip;