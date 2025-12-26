import React from 'react';
import { Camera, Palette, Megaphone, ShoppingBag, Users, Briefcase, Cpu, Rocket, Video, Plane } from 'lucide-react';

const TargetAudience: React.FC = () => {
  const audiences = [
    {
      icon: Cpu,
      title: "AI Enthusiasts",
    },
    {
      icon: Briefcase,
      title: "Freelancers & Consultants",
    },
    {
      icon: Plane,
      title: "Digital Nomads",
    },
    {
      icon: Rocket,
      title: "Aspiring Entrepreneurs",
    },
    {
      icon: Video,
      title: "Content Creators",
    },
    {
      icon: Camera,
      title: "Photographers & Videographers",
    },
    {
      icon: Palette,
      title: "Graphic Designers",
    },
    {
      icon: Megaphone,
      title: "Social Media Managers",
    },
    {
      icon: ShoppingBag,
      title: "E-commerce Founders",
    },
    {
      icon: Users,
      title: "Marketing Agencies",
    },
  ];

  return (
    <section className="py-12 bg-luxury-black border-t border-white/5">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-8">
          <p className="text-electric-500 font-bold tracking-widest text-xs uppercase mb-2">Who is this for?</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
            VIZ CLUB AI is <span className="text-electric-500">Perfect For</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 max-w-6xl mx-auto">
          {audiences.map((audience, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-4 md:p-4 rounded-lg hover:border-electric-500/50 hover:bg-white/10 transition-all group flex flex-col items-center justify-center text-center gap-3 cursor-default h-full">
              <div className="w-10 h-10 bg-electric-500/10 rounded-md flex items-center justify-center flex-shrink-0 group-hover:bg-electric-500/20 transition-colors">
                <audience.icon className="text-electric-500" size={20} />
              </div>
              <h3 className="text-white font-bold text-xs md:text-sm leading-tight">{audience.title}</h3>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 text-gray-500 text-xs max-w-lg mx-auto leading-relaxed">
          <span className="font-bold text-white">Note:</span> No prior AI experience required. If you have a laptop and internet, you're ready.
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;