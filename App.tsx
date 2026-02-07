import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Benefits from './components/Benefits';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import Footer from './components/Footer';
import GlowBackground from './components/ui/GlowBackground';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-background text-white selection:bg-primary/30 overflow-hidden">
      {/* Global Background Effect */}
      <GlowBackground />
      
      <div className="relative z-10 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <Features />
          <Benefits />
          <Testimonials />
          <Pricing />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;