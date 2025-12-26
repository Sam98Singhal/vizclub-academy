import React, { useState, useEffect } from 'react';

const StickyEnroll: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past roughly the first screen height (Hero)
      if (window.scrollY > window.innerHeight * 0.8) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToPricing = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 z-50 p-6 pb-4 flex justify-center transition-transform duration-500 ease-in-out pointer-events-none ${
        isVisible ? 'translate-y-0' : 'translate-y-32'
      }`}
    >
      <button 
        onClick={scrollToPricing}
        className="pointer-events-auto w-full max-w-md bg-gradient-to-r from-electric-600 via-blue-300 to-white text-black font-display font-bold text-lg py-3 rounded-full shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_50px_rgba(6,182,212,0.8)] transition-all hover:scale-[1.02] text-center border border-white/20 relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-white/40 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
        <span className="relative z-10 tracking-wide">Enroll Now</span>
      </button>
    </div>
  );
};

export default StickyEnroll;