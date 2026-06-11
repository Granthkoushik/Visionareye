import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HzScience from './components/HzScience';
import CoreVectors from './components/CoreVectors';
import AlertnessFeed from './components/AlertnessFeed';
import SpecsDrawer from './components/SpecsDrawer';
import DemoModal from './components/DemoModal';
import Footer from './components/Footer';
import { ArrowRight, MessageSquare, Terminal } from 'lucide-react';

export default function App() {
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  // Smooth scroll helper
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#131314] text-[#e5e2e3] font-sans antialiased relative selection:bg-brand-orange/30 selection:text-white">
      
      {/* Absolute background accent elements */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-brand-blue/10 via-transparent to-transparent pointer-events-none select-none z-0" />
      
      {/* Header element */}
      <Navbar 
        onRequestDemo={() => setIsDemoOpen(true)}
        onOpenSpecs={() => setIsSpecsOpen(true)}
        onScrollTo={handleScrollTo}
      />

      {/* Hero display block */}
      <main className="relative z-10">
        
        {/* HERO */}
        <Hero 
          onRequestDemo={() => setIsDemoOpen(true)}
          onOpenSpecs={() => setIsSpecsOpen(true)}
          onScrollTo={handleScrollTo}
        />

        {/* SCIENCE OF 3HZ */}
        <HzScience />

        {/* BIOMETRIC DETECTION VECTORS */}
        <CoreVectors />

        {/* REAL-TIME TELEMETRY FEED WORKSPACE */}
        <AlertnessFeed />

        {/* READY TO PROTECT YOUR FLEET - CTA */}
        <section className="py-24 bg-gradient-to-b from-[#131314] to-[#0e0e0f] relative overflow-hidden">
          
          {/* visual ring glow effects */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-brand-blue/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute top-12 right-[10%] w-64 h-64 bg-brand-orange/5 rounded-full blur-[80px] pointer-events-none" />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <span className="text-sm font-mono text-brand-orange uppercase tracking-widest font-semibold block mb-3">
              Fleet Sandbox Trial Program
            </span>
            <h3 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6">
              Ready to Protect Your Fleet?
            </h3>
            <p className="text-base sm:text-lg text-[#c6c5d4] max-w-2xl mx-auto mb-10 leading-relaxed font-light">
              Join hundreds of logistics companies that have reduced driver fatigue-related incidents by over <strong>85%</strong> with VisionarEYE technology. Request a prototype unit sent directly to your depot.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
              <button
                onClick={() => setIsDemoOpen(true)}
                className="w-full sm:w-auto relative group overflow-hidden inline-flex items-center justify-center px-8 py-4 rounded-xl text-base font-semibold text-black bg-brand-orange hover:bg-brand-orange/90 transition-all shadow-lg hover:shadow-brand-orange/20 cursor-pointer"
              >
                <span>Get Started Today</span>
                <ArrowRight className="w-5 h-5 ml-2.5 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => {
                  alert("Opening pilot team line. Our instant coordinator phone number is active: +1 (888) 919-BIOM");
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl text-sm font-semibold text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 mr-2.5 text-brand-blue" />
                <span>Talk to a Safety Expert</span>
              </button>
            </div>

            {/* Quick deployment parameters status */}
            <div className="mt-12 flex items-center justify-center space-x-2 text-xs font-mono text-white/40">
              <Terminal className="w-4 h-4 text-brand-orange animate-pulse" />
              <span>OVER-THE-AIR OTA SANDBOX UNITS IN STORAGE READY // DC 12-36V COMPATIBLE</span>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <Footer 
        onRequestDemo={() => setIsDemoOpen(true)}
        onOpenSpecs={() => setIsSpecsOpen(true)}
        onScrollTo={handleScrollTo}
      />

      {/* TECHNICAL blue-prints DRAWER */}
      <SpecsDrawer 
        isOpen={isSpecsOpen}
        onClose={() => setIsSpecsOpen(false)}
      />

      {/* LIVE SCHEDULER MODAL */}
      <DemoModal 
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
      />

    </div>
  );
}
