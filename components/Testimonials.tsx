import React from 'react';
import { Quote, MapPin } from 'lucide-react';

interface TestimonialData {
  quote: string;
  highlight: string;
  name: string;
  location: string;
  imgSeed: string;
  delay?: string;
}

const Testimonials: React.FC = () => {
  const testimonials: TestimonialData[] = [
    {
      quote: "I was working a corporate BPO job. I learned the 'Branding Reel' workflow and pitched a US startup. I earned more in <span class='text-white font-bold'>one month</span> than my entire yearly salary.",
      highlight: "one month",
      name: "Maria C.",
      location: "Manila, Philippines",
      imgSeed: "manila",
    },
    {
      quote: "Working from home in Lahore, I never thought I'd work with US brands. VIZCLUB's outreach scripts helped me land a <span class='text-white font-bold'>fashion label in Miami</span>. My income has 10x'd.",
      highlight: "fashion label in Miami",
      name: "Zara K.",
      location: "Lahore, Pakistan",
      imgSeed: "pakistan",
    },
    {
      quote: "I moved from being a freelance editor to an Agency Owner. The <span class='text-white font-bold'>'High-Ticket' module</span> changed my mindset. I stopped charging hourly and started charging for value.",
      highlight: "'High-Ticket' module",
      name: "James T.",
      location: "New York, USA",
      imgSeed: "nyc",
    },
    {
      quote: "I used to edit wedding videos for peanuts. The 'AI Commercial' workflow allowed me to pitch a Bangalore tech startup. I closed a <span class='text-white font-bold'>$3,500 deal</span> instantly.",
      highlight: "$3,500 deal",
      name: "Aarav P.",
      location: "Mumbai, India",
      imgSeed: "india",
    },
    {
      quote: "I create content for 3 Australian fashion brands while traveling. The AI tools do 90% of the work, I just curate. This is <span class='text-white font-bold'>true freedom</span>.",
      highlight: "true freedom",
      name: "Chaiwat B.",
      location: "Chiang Mai, Thailand",
      imgSeed: "thai2",
    },
    {
      quote: "I'm an architect by trade. VIZCLUB taught me to visualize luxury properties instantly. I now charge real estate developers <span class='text-white font-bold'>$3k per video tour</span>.",
      highlight: "$3k per video tour",
      name: "Sofia V.",
      location: "Santiago, Chile",
      imgSeed: "chile",
    }
  ];

  return (
    <section className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background World Map hint */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-no-repeat bg-center bg-contain invert filter contrast-200"></div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-16">
          Global Success Stories. <br />
          <span className="text-electric-500">Real Income. Real Freedom.</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="glass-card p-8 rounded-2xl relative hover:border-electric-500/30 transition-colors duration-300 group">
              <Quote className="text-electric-500/50 absolute top-6 right-6 group-hover:text-electric-500 transition-colors" size={40} />
              
              <p 
                className="text-gray-300 mb-6 relative z-10 leading-relaxed text-sm"
                dangerouslySetInnerHTML={{ __html: t.quote }} 
              />
              
              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="w-10 h-10 rounded-full bg-gray-700 overflow-hidden border border-white/10 group-hover:border-electric-500 transition-colors">
                  <img src={`https://picsum.photos/seed/${t.imgSeed}/100/100`} alt={t.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div>
                  <h4 className="text-white font-bold">{t.name}</h4>
                  <p className="text-xs text-electric-400 uppercase tracking-wide flex items-center gap-1">
                    <MapPin size={10} /> {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;