import React, { useState } from 'react';
import { Plus, Brain, Fingerprint, Layers, Film } from 'lucide-react';

const Module: React.FC<{ 
  number: string; 
  title: string; 
  items: string[]; 
  isOpen: boolean; 
  onClick: () => void;
  icon: React.ElementType 
}> = ({ number, title, items, isOpen, onClick, icon: Icon }) => {
  return (
    <div className="border border-white/10 rounded-xl overflow-hidden bg-white/5 transition-all duration-300 hover:border-electric-500/30">
      <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-6 text-left"
      >
        <div className="flex items-center gap-4 min-w-0">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${isOpen ? 'bg-electric-500 text-black' : 'bg-white/10 text-electric-400'}`}>
            <Icon size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-xs text-gray-500 uppercase tracking-widest block mb-1">Module {number}</span>
            <h4 className="text-white font-bold text-lg md:text-xl leading-tight pr-4">{title}</h4>
          </div>
        </div>
        <div className={`p-2 rounded-full border border-white/10 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-45 bg-white/10' : ''}`}>
          <Plus size={16} className="text-white" />
        </div>
      </button>
      
      <div className={`overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-6 pt-0 pl-[4.5rem] md:pl-20">
          <ul className="space-y-3">
            {items.map((item, i) => (
              <li key={i} className={`text-gray-400 flex items-start gap-2 text-sm ${item.includes('💡') ? 'text-white font-medium mt-4 p-3 bg-white/5 rounded-lg border border-white/5' : ''}`}>
                {!item.includes('💡') && (
                  <span className="w-1.5 h-1.5 rounded-full bg-electric-500 mt-2 flex-shrink-0"></span>
                )}
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const Curriculum: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const modules = [
    {
      icon: Brain,
      title: "Creative Direction & Story Foundations",
      items: [
        "Think like a creative director. Craft stories that sell. Build campaigns that go viral.",
        "Story structures for UGC ads, product showcase videos, cinematic reels & brand stories",
        "How to create emotion in 3 seconds: hooks, tension, visual cues, payoff",
        "Creative direction: framing, composition, pacing, mood, brand identity",
        "Campaign thinking: moodboards → storybeats → content map → ad variations",
        "Brand psychology: understanding desire, lifestyle, transformation & visual narrative",
        "💡 Outcome: Students gain the creative director’s mind — the foundation of all high-end work."
      ]
    },
    {
      icon: Fingerprint,
      title: "Consistency & Realism Systems",
      items: [
        "Solve the hardest AI problem: stable, realistic characters, products & worlds",
        "Face & character identity locking across 10–60 shots",
        "Realism pipelines: texture, lighting, skin detail, geometry",
        "Product consistency: angles, labels, materials, reflections",
        "Unified visual universe: UGC, Reels, Testimonials, Launch films",
        "Performance continuity: expressions, poses, gestures, lip-sync accuracy",
        "💡 Outcome: Everything looks like a real production — not AI stitched together."
      ]
    },
    {
      icon: Film,
      title: "Asset Generation: Image & Video Production",
      items: [
        "Tools: Midjourney, Higgsfield, Nano Banana Pro, Veo 3.1, Kling 2.6",
        "Image generation pipeline: hero frames, product stills, lifestyle scenes",
        "Motion generation: camera moves (dolly, orbit, POV, parallax, crane)",
        "Shot matching for storytelling continuity",
        "Production formats: UGC ads, Product showcase, Cinematic reels, Aesthetic loops",
        "💡 Outcome: Students can produce every asset needed for a full brand campaign."
      ]
    },
    {
      icon: Layers,
      title: "Final Video Making: Edit → Sound → Export",
      items: [
        "Editing psychology for Reels/TikTok/Shorts (rhythm, pacing, speed ramps)",
        "Sound design: SFX layering, emotional music arcs, ambience",
        "Color grading basics: tone, contrast, warmth, cinematic curves",
        "Sequencing frames → motion → text → sound into a final ad",
        "Export formats for all major platforms (9:16 optimized)",
        "💡 Outcome: Create finished, client-ready branded videos that look expensive."
      ]
    }
  ];

  return (
    <section className="pt-24 pb-12 bg-gradient-to-b from-black to-luxury-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 items-start relative">
          
          <div className="w-full md:w-1/3 relative md:sticky md:top-24 mb-10 md:mb-0 z-10">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
              The Blueprint <br/>
              <span className="text-electric-500">They Are Hungry For.</span>
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Most courses teach buttons. We teach <span className="text-white font-bold">vision and business</span>. 
              This is the exact curriculum used to train our internal agency team.
            </p>
            <div className="p-6 rounded-xl bg-electric-500/10 border border-electric-500/20 backdrop-blur-md">
               <p className="text-electric-400 text-sm font-bold uppercase tracking-widest mb-2">Instant Access</p>
               <p className="text-white text-xl md:text-2xl font-bold mb-1 leading-tight">65+ Videos, Advanced Prompt Guides, Creative Workflows</p>
            </div>
          </div>

          <div className="md:w-2/3 space-y-4 w-full relative z-0">
            {modules.map((m, i) => (
              <Module 
                key={i} 
                number={`0${i+1}`} 
                {...m} 
                isOpen={openIndex === i} 
                onClick={() => setOpenIndex(openIndex === i ? null : i)} 
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Curriculum;