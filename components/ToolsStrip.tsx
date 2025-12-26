import React from 'react';

const ToolsStrip: React.FC = () => {
  const tools = [
    "MIDJOURNEY", 
    "KLING AI", 
    "VEO", 
    "RUNWAY GEN-3", 
    "HIGGSFIELD",
    "LUMA", 
    "FLUX 2", 
    "GEMINI 3", 
    "META AI",
    "ELEVENLABS", 
    "SUNO", 
    "TOPAZ", 
    "CAPCUT"
  ];

  return (
    <section className="py-12 border-y border-white/5 bg-black/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 text-center">
        <p className="text-gray-500 text-sm tracking-widest uppercase mb-8">Command The Best Engines In The World</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50">
          {tools.map((tool, i) => (
            <span key={i} className="text-xl md:text-2xl font-display font-bold text-white/40 hover:text-white transition-colors cursor-default whitespace-nowrap">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsStrip;