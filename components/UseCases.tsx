import React, { useState } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import { generateMarketingImage } from '../services/geminiService';

interface UseCaseProps {
  title: string;
  category: string;
  description: string;
  defaultImage: string;
  prompt: string;
}

const UseCaseCard: React.FC<UseCaseProps> = ({ title, category, description, defaultImage, prompt }) => {
  const [image, setImage] = useState(defaultImage);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const generated = await generateMarketingImage(prompt);
    if (generated) {
      setImage(generated);
    }
    setLoading(false);
  };

  return (
    <div className="group relative rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-electric-500/50 transition-all duration-500 h-full flex flex-col shadow-lg w-[85vw] max-w-[320px] md:w-[350px] flex-shrink-0 mx-3">
      {/* Image Area - Shortened on mobile (h-48) */}
      <div className="h-48 md:h-64 relative overflow-hidden bg-black/50">
        <img 
          src={image} 
          alt={title} 
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${loading ? 'opacity-50 blur-sm' : ''}`} 
        />
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-electric-500 animate-spin" />
          </div>
        )}
        <div className="absolute top-3 right-3 md:top-4 md:right-4">
           <button 
             onClick={handleGenerate}
             disabled={loading}
             className="bg-black/60 backdrop-blur-md p-2 rounded-full text-white/70 hover:text-electric-400 hover:bg-black/80 transition-all border border-white/10"
             title="Generate with Gemini Nano Banana"
           >
             <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
           </button>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-5 flex flex-col flex-grow bg-luxury-black/80 backdrop-blur-sm">
        <p className="text-electric-400 text-[10px] md:text-xs font-display tracking-widest uppercase mb-2">{category}</p>
        <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">{description}</p>
      </div>
    </div>
  );
};

const UseCases: React.FC = () => {
  const cases = [
    {
      category: "Lifestyle",
      title: "UGC & Lifestyle",
      description: "Create authentic-looking influencers for skincare, fashion, and travel brands without hiring talent.",
      defaultImage: "https://picsum.photos/seed/lifestyle/600/400",
      prompt: "A hyper-realistic lifestyle photography shot of a young influencer holding a luxury skincare bottle in a sunny minimalist bathroom, soft lighting, 8k resolution, shot on film"
    },
    {
      category: "Paid Ads",
      title: "Meta Cinematic Ads",
      description: "High-conversion scroll-stoppers. Create the 'hook' visually to lower CPA on Facebook & Instagram.",
      defaultImage: "https://picsum.photos/seed/neon/600/400",
      prompt: "Cinematic shot of a futuristic nike sneaker concept levitating with neon lights and smoke, dark background, commercial product photography, 4k"
    },
    {
      category: "Fashion",
      title: "Editorial Fashion",
      description: "High-fashion editorials in exotic locations. Control the model, cloth simulation, and lighting.",
      defaultImage: "https://picsum.photos/seed/vogue/600/400",
      prompt: "High fashion editorial photography, avant-garde outfit made of bioluminescent material, model posing in a black sand desert at twilight, vogue magazine style"
    },
    {
      category: "E-Commerce",
      title: "Product Photoshoot",
      description: "Studio-grade product photography on demand. Change backgrounds instantly for A/B testing.",
      defaultImage: "https://picsum.photos/seed/perfume/600/400",
      prompt: "Macro product shot of a luxury perfume bottle on a piece of dark slate, surrounded by mist and golden lighting, sharp focus, commercial photography"
    },
    {
      category: "Real Estate",
      title: "Luxury Architecture",
      description: "Virtual staging and fly-throughs of unbuilt properties. Sell the dream before it's built.",
      defaultImage: "https://picsum.photos/seed/mansion/600/400",
      prompt: "Architectural photography of a hyper-modern luxury villa in Bali with an infinity pool overlooking the jungle, golden hour lighting, photorealistic"
    },
    {
      category: "Automotive",
      title: "Car Commercials",
      description: "Running footage of vehicles in any environment. Perfect for dealerships and auto brands.",
      defaultImage: "https://picsum.photos/seed/car/600/400",
      prompt: "Cinematic shot of a silver porsche driving on a wet rainy cyberpunk street at night, neon reflections, motion blur, unreal engine 5 style"
    },
    {
      category: "Food & Bev",
      title: "Cinematic Food",
      description: "Mouth-watering commercials for restaurants. Steam, sizzle, and slow-motion pours.",
      defaultImage: "https://picsum.photos/seed/burger/600/400",
      prompt: "Close up commercial shot of a gourmet burger with melting cheese and steam rising, dark moody lighting, 8k resolution, food photography"
    },
    {
      category: "Music",
      title: "Music Visuals",
      description: "Trippy, abstract, or narrative visuals for Spotify Canvases and music videos.",
      defaultImage: "https://picsum.photos/seed/music/600/400",
      prompt: "Abstract psychedelic visual of sound waves turning into colorful smoke, deep purple and blue palette, 3d render, surrealism"
    },
    {
      category: "Tech",
      title: "SaaS & 3D Abstract",
      description: "Clean, high-end 3D abstract shapes for software landing pages and tech branding.",
      defaultImage: "https://picsum.photos/seed/tech/600/400",
      prompt: "Abstract 3D glass shapes floating in a white void, soft shadows, iridescent colors, clean corporate tech style, blender render"
    },
    {
      category: "Corporate",
      title: "Pro Headshots",
      description: "Generate consistent, professional team headshots without scheduling a photographer.",
      defaultImage: "https://picsum.photos/seed/ceo/600/400",
      prompt: "Professional headshot of a confident creative director in a modern office, depth of field, natural lighting, canon 5d style"
    }
  ];

  return (
    <section id="use-cases" className="py-16 md:py-24 bg-luxury-black overflow-hidden relative">
      <div className="container mx-auto px-6 mb-12 text-center md:text-left">
         <h3 className="text-2xl md:text-5xl font-display font-bold text-white max-w-4xl leading-tight">
           The One AI Skill That Dominates Campaigns, Branding & Every Platform You Touch.
         </h3>
      </div>

      {/* Infinite Marquee Container */}
      <div className="relative w-full overflow-hidden">
        {/* Gradients to fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-8 md:w-32 bg-gradient-to-r from-luxury-black to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-8 md:w-32 bg-gradient-to-l from-luxury-black to-transparent z-10"></div>

        {/* Scrolling Track */}
        <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
          {/* Double the array to create seamless loop */}
          {[...cases, ...cases].map((c, i) => (
            <UseCaseCard key={i} {...c} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default UseCases;