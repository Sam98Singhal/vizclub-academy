import React, { useState } from 'react';
import { ArrowRight, Play, Zap, ChevronDown, Globe } from 'lucide-react';
import VideoModal from './VideoModal';

const Hero: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollToUseCases = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('use-cases');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-0">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center opacity-40 animate-pulse-slow"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-r from-luxury-black/90 via-transparent to-luxury-black/90"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center justify-center h-full flex-grow pt-20 md:pt-0">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center justify-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full glass-card border-electric-500/30 mb-8 animate-fade-in-down">
            <Zap className="w-3 h-3 text-electric-500" />
            <span className="text-electric-400 text-[10px] md:text-xs font-display tracking-widest uppercase">The 2026 AI Creator Wave Is Here</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-7xl font-display font-bold text-white leading-tight tracking-tighter mb-8 md:mb-10">
            Master AI Content <br className="hidden md:block" /> Creation 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-electric-400 to-electric-600 text-glow"> & Command High-Ticket Clients.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-base md:text-2xl text-gray-400 font-light max-w-4xl mx-auto leading-relaxed md:leading-relaxed px-2 mb-10 md:mb-12">
            Right now, a tiny group of creators is quietly taking all the attention, all the clients, and all the money leveraging Generative AI — and the window to join their tier is closing fast.
          </p>

          {/* CTA Area - Stacked on Mobile (2 Rows), Horizontal on Desktop */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 w-full max-w-xs md:max-w-none mx-auto mb-24 md:mb-16">
            <button 
              onClick={scrollToUseCases}
              className="group relative w-full md:w-auto px-8 md:px-12 py-5 bg-white text-black font-bold rounded-none hover:bg-electric-400 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]"
            >
              <span className="relative z-10 flex items-center justify-center gap-3 uppercase tracking-widest font-display text-sm md:text-lg whitespace-nowrap">
                Start Transformation
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-electric-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            </button>
            
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-3 md:gap-4 text-white/80 hover:text-white transition-colors group"
            >
              <div className="w-10 h-10 md:w-14 md:h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:border-electric-500 transition-all group-hover:scale-110">
                <Play className="w-3 h-3 md:w-5 md:h-5 fill-current" />
              </div>
              <span className="uppercase text-xs md:text-base tracking-[0.2em] font-display whitespace-nowrap">Watch The Vision</span>
            </button>
          </div>

        </div>
      </div>

      {/* Social Proof - Increased gap from buttons on mobile */}
      <div className="flex relative md:absolute bottom-10 md:bottom-24 left-0 md:left-1/2 md:-translate-x-1/2 flex-col items-center gap-6 z-20 animate-fade-in-up delay-300 w-full px-4 mb-10 md:mb-0">
        {/* Avatar Stack */}
        <div className="flex items-center -space-x-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-black overflow-hidden grayscale hover:grayscale-0 transition-all duration-300 z-10 relative shadow-2xl">
              <img 
                src={`https://picsum.photos/seed/creator${i}/150/150`} 
                alt="Creator" 
                className="w-full h-full object-cover" 
              />
            </div>
          ))}
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-black bg-white/10 flex items-center justify-center backdrop-blur-md z-20 relative shadow-2xl">
            <span className="text-electric-400 text-sm md:text-base font-bold font-display">+1k</span>
          </div>
        </div>

        {/* Text */}
        <div className="flex items-center gap-3 text-[10px] md:text-sm tracking-[0.2em] uppercase bg-black/60 px-6 py-3 rounded-full border border-white/10 backdrop-blur-md shadow-2xl whitespace-nowrap">
          <Globe className="text-electric-500 w-4 h-4" />
          <span className="text-gray-400">Creators Building Influence in <span className="text-white font-bold ml-1">40+ Countries</span></span>
        </div>
      </div>

      {/* Scroll Indicator - Desktop Only */}
      <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 opacity-60 animate-bounce cursor-pointer" onClick={scrollToUseCases}>
        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">Scroll</span>
        <ChevronDown className="text-electric-500" size={20} />
      </div>

      {/* Video Modal */}
      <VideoModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        videoUrl="/vision.mp4"
        videoId="5Us0KhCmTIY"
      />
    </section>
  );
};

export default Hero;