import { ArrowRight, ShieldCheck, Terminal, Cpu } from 'lucide-react';

interface HeroProps {
  onRequestDemo: () => void;
  onOpenSpecs: () => void;
  onScrollTo: (id: string) => void;
}

export default function Hero({ onRequestDemo, onOpenSpecs, onScrollTo }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex flex-col items-center justify-center overflow-hidden px-4">
      
      {/* Dynamic Biometric Scanning Background (SVG and CSS Grids) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
        
        {/* Subtle grid system */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:48px_48px]" />
        
        {/* Radial brand color glows */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-brand-blue/10 blur-[130px]" />
        <div className="absolute bottom-[10%] left-[20%] w-[350px] h-[350px] rounded-full bg-brand-orange/5 blur-[100px]" />

        {/* Floating Scanner Wave */}
        <div className="absolute inset-0">
          <svg className="w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="scanner-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3F49A6" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#F49127" stopOpacity="0.8" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* scanning path line */}
            <line x1="0" y1="20%" x2="100%" y2="20%" stroke="url(#scanner-grad)" strokeWidth="3" className="animate-[bounce_8s_infinite_ease-in-out]" />
          </svg>
        </div>

        {/* Decorative Scanning Circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[1200px] max-h-[1200px] border border-white/3 rounded-full flex items-center justify-center">
          <div className="w-[60%] h-[60%] border border-white/4 rounded-full flex items-center justify-center animate-[spin_120s_linear_infinite]">
            <div className="w-[1px] h-full bg-gradient-to-b from-brand-orange/30 to-transparent" />
          </div>
          <div className="absolute w-[40%] h-[40%] border border-dashed border-brand-blue/10 rounded-full animate-[spin_80s_linear_infinite_reverse]" />
        </div>
      </div>

      {/* Hero Main Content Block */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        
        {/* Micro Badge */}
        <div className="mb-6 inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-blue/10 border border-brand-blue/30 text-xs font-mono tracking-wider text-brand-blue font-semibold uppercase animate-fade-in">
          <ShieldCheck className="w-4 h-4 text-brand-orange" />
          <span className="text-white/90">Advanced Biometric Safety</span>
        </div>

        {/* Typography Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black tracking-tight text-white mb-6 leading-[1.1] max-w-3xl">
          Real-Time Drowsiness Detection for{' '}
          <span className="relative">
            <span className="relative z-10 text-[#F49127]">Professional Drivers</span>
            <span className="absolute left-0 bottom-1 w-full h-[6px] bg-brand-blue/30 -z-10 rounded" />
          </span>
        </h1>

        {/* Intro Subtitle */}
        <p className="text-base sm:text-lg md:text-xl font-sans text-[#c6c5d4] max-w-2xl mb-10 leading-relaxed font-light">
          Our AI-driven system monitors alertness through high-precision ocular analysis, preventing fatigue-related accidents before they happen.
        </p>

        {/* Action Button Set */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto px-4 mb-16">
          <button
            onClick={onRequestDemo}
            className="w-full sm:w-auto relative group overflow-hidden inline-flex items-center justify-center px-8 py-4 rounded-xl text-base font-semibold text-black bg-brand-orange hover:bg-brand-orange/90 transition-all duration-300 shadow-lg cursor-pointer hover:shadow-brand-orange/20 active:scale-95"
          >
            <span>Request Demo</span>
            <ArrowRight className="w-5 h-5 ml-2.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            onClick={() => onScrollTo('simulator')}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl text-base font-semibold text-white bg-white/5 border border-white/12 hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer active:scale-95"
          >
            <span>Live Simulator</span>
          </button>
        </div>

        {/* High Tech Status Metrics Dashboard (Decorative Footer in Hero) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl bg-[#1c1b1c]/60 backdrop-blur-md rounded-2xl p-6 border border-white/5 shadow-2xl">
          <div className="flex flex-col items-center justify-center p-3 border-r border-white/5 last:border-0">
            <div className="text-2xl sm:text-3xl font-mono font-bold text-brand-orange">60 FPS</div>
            <div className="text-[10px] sm:text-xs font-mono text-white/50 uppercase tracking-widest mt-1">Ocular Sampling</div>
          </div>
          <div className="flex flex-col items-center justify-center p-3 md:border-r border-white/5 last:border-0">
            <div className="text-2xl sm:text-3xl font-mono font-bold text-white">99.8%</div>
            <div className="text-[10px] sm:text-xs font-mono text-white/50 uppercase tracking-widest mt-1">Accuracy Rate</div>
          </div>
          <div className="flex flex-col items-center justify-center p-3 border-r border-white/5 last:border-0">
            <div className="text-2xl sm:text-3xl font-mono font-bold text-white">3 Hz</div>
            <div className="text-[10px] sm:text-xs font-mono text-white/50 uppercase tracking-widest mt-1">Alert Pulse</div>
          </div>
          <div className="flex flex-col items-center justify-center p-3">
            <div className="text-2xl sm:text-3xl font-mono font-bold text-brand-blue">&lt; 50ms</div>
            <div className="text-[10px] sm:text-xs font-mono text-white/50 uppercase tracking-widest mt-1">Response Delay</div>
          </div>
        </div>

      </div>

      {/* Decorative Slide Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer flex flex-col items-center" onClick={() => onScrollTo('science')}>
        <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase mb-2">The Science</span>
        <div className="w-[1px] h-8 bg-brand-orange/40" />
      </div>
    </section>
  );
}
