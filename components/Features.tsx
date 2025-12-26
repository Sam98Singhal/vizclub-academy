import React from 'react';
import { Camera, User, Film, Layers, Music, Aperture } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  desc: string;
  imgUrl: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, desc, imgUrl }) => (
  <div className="group relative h-80 rounded-xl overflow-hidden glass-card transition-all duration-500 hover:scale-[1.02]">
    {/* Background Image */}
    <div 
      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-60"
      style={{ backgroundImage: `url(${imgUrl})` }}
    ></div>
    
    {/* Gradient Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>

    {/* Content */}
    <div className="absolute bottom-0 left-0 p-6 w-full">
      <div className="mb-4 text-electric-400 bg-electric-500/10 p-2 rounded-lg inline-block backdrop-blur-md border border-electric-500/20">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-display font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
  </div>
);

const Features: React.FC = () => {
  const features = [
    {
      icon: Aperture,
      title: "Hyper-Realism",
      desc: "Midjourney Mastery. Create photos distinguishable from real life. Lighting, texture, and composition hacks.",
      imgUrl: "https://picsum.photos/seed/cyberpunk/600/800?grayscale"
    },
    {
      icon: User,
      title: "True Consistency",
      desc: "The Character Lock. Keep your actor's face and outfit identical across 50 scenes for narrative films.",
      imgUrl: "https://picsum.photos/seed/portrait/600/800?grayscale"
    },
    {
      icon: Camera,
      title: "Cinematic Motion",
      desc: "Camera Control. Master pans, zooms, and drone shots using Kling & Veo. No more warping.",
      imgUrl: "https://picsum.photos/seed/city/600/800?grayscale"
    },
    {
      icon: Layers,
      title: "The 'Human' Element",
      desc: "AI Actors that feel alive. Micro-expressions, blinking, and natural movement that breaks the uncanny valley.",
      imgUrl: "https://picsum.photos/seed/eyes/600/800?grayscale"
    },
    {
      icon: Music,
      title: "Audio Engineering",
      desc: "Soundscapes. AI music, SFX, and lip-synced voiceovers that sell the emotion. Full mixing guide.",
      imgUrl: "https://picsum.photos/seed/speaker/600/800?grayscale"
    }
  ];

  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="mb-12">
           <h2 className="text-sm font-display font-bold text-electric-400 tracking-[0.2em] uppercase mb-4">The Complete Stack</h2>
           <h3 className="text-4xl md:text-5xl font-bold text-white">Irresistible Skill Stacking.</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <FeatureCard key={i} {...f} />
            ))}
            {/* CTA in the grid */}
            <div className="glass-card rounded-xl p-8 flex flex-col justify-center items-center text-center border-electric-500/30">
               <h3 className="text-2xl font-display font-bold text-white mb-4">Ready to Master This?</h3>
               <p className="text-gray-400 mb-8">Join the elite creators building the future.</p>
               <a 
                href="https://buy.stripe.com/eVq00i2NP7wu7xC5q66Na02" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full px-6 py-3 bg-electric-600 hover:bg-electric-500 text-white font-bold uppercase tracking-wide transition-colors text-center rounded"
               >
                 Get Access Now
               </a>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Features;