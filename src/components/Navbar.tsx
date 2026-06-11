import React from 'react';
import { Eye, Menu, X } from 'lucide-react';

interface NavbarProps {
  onRequestDemo: () => void;
  onOpenSpecs: () => void;
  onScrollTo: (id: string) => void;
}

export default function Navbar({ onRequestDemo, onOpenSpecs, onScrollTo }: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#131314]/85 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <button 
            onClick={() => onScrollTo('hero')}
            className="flex items-center space-x-3 group cursor-pointer"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-brand-blue/10 border border-brand-blue/30 transition-all duration-300 group-hover:scale-105 group-hover:border-brand-orange/40">
              <Eye className="w-6 h-6 text-brand-orange transition-transform duration-500 group-hover:rotate-6" />
              <div className="absolute inset-0 rounded-lg bg-brand-blue/20 blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <span className="text-xl font-display font-bold tracking-tight text-white flex items-center">
              Visionar<span className="text-brand-orange">EYE</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => onScrollTo('science')}
              className="text-sm font-sans font-medium text-[#c6c5d4] hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Science of 3Hz
            </button>
            <button 
              onClick={() => onScrollTo('vectors')}
              className="text-sm font-sans font-medium text-[#c6c5d4] hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Technology
            </button>
            <button 
              onClick={() => onScrollTo('simulator')}
              className="text-sm font-sans font-medium text-[#c6c5d4] hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Real-Time Feed
            </button>
            <button 
              onClick={onOpenSpecs}
              className="text-sm font-sans font-medium text-[#c6c5d4] hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Technical Specs
            </button>
          </div>

          {/* Desktop Action Banner */}
          <div className="hidden md:block">
            <button
              onClick={onRequestDemo}
              className="relative inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-sans font-semibold text-black bg-brand-orange hover:bg-brand-orange/90 transition-all duration-200 shadow-md group overflow-hidden cursor-pointer active:scale-95"
            >
              Get Started
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-[#c6c5d4] hover:text-white hover:bg-white/5 focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-[#131314]/98 border-b border-white/5 px-2 pt-2 pb-6 space-y-1 sm:px-3">
          <button
            onClick={() => {
              onScrollTo('science');
              setIsOpen(false);
            }}
            className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-[#c6c5d4] hover:text-white hover:bg-white/5"
          >
            Science of 3Hz
          </button>
          <button
            onClick={() => {
              onScrollTo('vectors');
              setIsOpen(false);
            }}
            className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-[#c6c5d4] hover:text-white hover:bg-white/5"
          >
            Technology
          </button>
          <button
            onClick={() => {
              onScrollTo('simulator');
              setIsOpen(false);
            }}
            className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-[#c6c5d4] hover:text-white hover:bg-white/5"
          >
            Real-Time Feed
          </button>
          <button
            onClick={() => {
              onOpenSpecs();
              setIsOpen(false);
            }}
            className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-[#c6c5d4] hover:text-white hover:bg-white/5"
          >
            Technical Specs
          </button>
          
          <div className="pt-4 px-3">
            <button
              onClick={() => {
                onRequestDemo();
                setIsOpen(false);
              }}
              className="w-full flex items-center justify-center py-3 text-center rounded-lg text-base font-semibold text-black bg-brand-orange hover:bg-brand-orange/90 transition-all duration-200 cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
