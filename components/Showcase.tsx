import React from 'react';
import { Play, Sparkles, ExternalLink, Film, Palette } from 'lucide-react';

const Showcase: React.FC = () => {
  const adCreatives = [
    {
      title: "Luxury Fragrance Campaign",
      type: "Product Ad",
      format: "16:9",
      img: "https://picsum.photos/seed/fragrance/800/450?grayscale",
      description: "Cinema-grade product commercial featuring fluid simulations and lighting entirely generated via AI."
    },
    {
      title: "E-com Fashion Hook",
      type: "Meta Reel",
      format: "9:16",
      img: "https://picsum.photos/seed/fashionhook/450/800?grayscale",
      description: "High-retention mobile-first content designed for 2s hooks and conversion."
    },
    {
      title: "Automotive Vision",
      type: "Cinematic Film",
      format: "16:9",
      img: "https://picsum.photos/seed/carad/800/450?grayscale",
      description: "Hyper-realistic driving footage in custom-built environments without a filming crew."
    },
    {
      title: "SaaS Tech Vision",
      type: "Explainer Intro",
      format: "16:9",
      img: "https://picsum.photos/seed/techshow/800/450?grayscale",
      description: "Abstract 3D motion graphics that communicate complex tech concepts through visual metaphor."
    }
  ];

  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-electric-500/10 border border-electric-500/30 text-electric-400 text-[10px] md:text-xs font-display tracking-widest uppercase mb-4">
              <Sparkles size={12} />
              <span>Real Deliverables</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
              Assets That Actually <span className="text-glow text-electric-500">Close High-Ticket Deals.</span>
            </h2>
            <p className="text-gray-400 text-lg">
              This isn't just theory. These are the types of high-margin assets you'll learn to produce for brands willing to pay premium retainers.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 text-white/40 text-xs md:text-sm font-display tracking-widest uppercase border-r border-white/10 pr-6">
              <Film size={16} /> <span>4K Renders</span>
            </div>
            <div className="flex items-center gap-2 text-white/40 text-xs md:text-sm font-display tracking-widest uppercase">
              <Palette size={16} /> <span>Original Style</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Main Large Showcase */}
          <div className="lg:col-span-2 group relative rounded-2xl overflow-hidden glass-card border-electric-500/20 shadow-2xl">
            <div className="aspect-video relative overflow-hidden">
               <img src={adCreatives[0].img} alt={adCreatives[0].title} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
               <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                    <Play className="text-white fill-current translate-x-1" size={32} />
                  </div>
               </div>
            </div>
            <div className="p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-electric-400 text-xs font-display tracking-[0.2em] uppercase">{adCreatives[0].type}</span>
                <span className="text-gray-500 text-xs font-mono">{adCreatives[0].format} ASPECT</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{adCreatives[0].title}</h3>
              <p className="text-gray-400 leading-relaxed">{adCreatives[0].description}</p>
            </div>
          </div>

          {/* Portrait Reel Showcase */}
          <div className="group relative rounded-2xl overflow-hidden glass-card border-electric-500/20 flex flex-col">
            <div className="flex-1 relative overflow-hidden bg-zinc-900">
               <img src={adCreatives[1].img} alt={adCreatives[1].title} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-electric-500/20 backdrop-blur-md border border-electric-500/40 flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.3)]">
                    <Play className="text-electric-400 fill-current translate-x-1" size={24} />
                  </div>
               </div>
            </div>
            <div className="p-6 bg-luxury-black/90">
              <span className="text-electric-400 text-xs font-display tracking-[0.2em] uppercase mb-2 block">{adCreatives[1].type}</span>
              <h3 className="text-xl font-bold text-white mb-2">{adCreatives[1].title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{adCreatives[1].description}</p>
            </div>
          </div>

          {/* Secondary 16:9s */}
          {adCreatives.slice(2).map((ad, i) => (
             <div key={i} className="group relative rounded-2xl overflow-hidden glass-card border-white/5 hover:border-electric-500/30 transition-all">
                <div className="aspect-video relative overflow-hidden">
                  <img src={ad.img} alt={ad.title} className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center">
                      <Play className="text-white fill-current translate-x-0.5" size={16} />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="text-white font-bold text-lg mb-1">{ad.title}</h4>
                  <p className="text-gray-500 text-xs">{ad.description}</p>
                </div>
             </div>
          ))}

          {/* Experience Grid Filler CTA */}
          <div className="rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center p-8 text-center bg-white/[0.02] hover:bg-white/[0.04] transition-all cursor-pointer group">
             <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-electric-500/50 transition-colors">
               <ExternalLink className="text-gray-500 group-hover:text-electric-400 transition-colors" />
             </div>
             <h3 className="text-white font-display font-bold text-xl mb-2">Build Your Own Portfolio</h3>
             <p className="text-gray-500 text-sm">We provide the templates and raw AI prompts used for these exact results.</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Showcase;