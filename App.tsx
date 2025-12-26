import React from 'react';
import Hero from './components/Hero';
import Opportunity from './components/Opportunity';
import About from './components/About';
import UseCases from './components/UseCases';
import GoneDays from './components/GoneDays';
import Features from './components/Features';
import TargetAudience from './components/TargetAudience';
import BusinessModule from './components/BusinessModule';
import Curriculum from './components/Curriculum';
import ToolsStrip from './components/ToolsStrip';
import Testimonials from './components/Testimonials';
import DirectorBot from './components/DirectorBot';
import FAQ from './components/FAQ';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import StickyEnroll from './components/StickyEnroll';
import Showcase from './components/Showcase';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-electric-500 selection:text-black relative">
       {/* Sticky Enroll Button Component */}
       <StickyEnroll />

      <Hero />
      
      <UseCases />
      <Showcase />
      <Opportunity />
      <About />
      <TargetAudience />
      <GoneDays />
      <Curriculum />
      <BusinessModule />
      <ToolsStrip />
      <Testimonials />
      <DirectorBot />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
};

export default App;