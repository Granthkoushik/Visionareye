import React from 'react';
import { Radio, Brain, Speaker, Play, Pause, Info } from 'lucide-react';

export default function HzScience() {
  const [isPlayingSound, setIsPlayingSound] = React.useState(false);
  const audioContextRef = React.useRef<AudioContext | null>(null);
  const oscillatorRef = React.useRef<OscillatorNode | null>(null);
  const gainNodeRef = React.useRef<GainNode | null>(null);
  const intervalIdRef = React.useRef<any | null>(null);

  // Toggle 3Hz Neuro Pulse beep simulation
  const toggleSound = () => {
    if (isPlayingSound) {
      stopPulse();
    } else {
      startPulse();
    }
  };

  const startPulse = () => {
    try {
      // Lazy init AudioContext
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(0, ctx.currentTime);
      mainGain.connect(ctx.destination);
      gainNodeRef.current = mainGain;

      // Make a low soft alert frequency (220Hz carrier wave, pulsed at 3Hz)
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, ctx.currentTime); // Low non-jarring cognitive tone
      osc.connect(mainGain);
      osc.start();
      oscillatorRef.current = osc;

      setIsPlayingSound(true);

      // Pulse the intensity at exactly 3.0 Hz (period is ~333ms, on/off at 166ms)
      let isOn = false;
      const interval = setInterval(() => {
        if (!gainNodeRef.current || ctx.state === 'closed') return;
        isOn = !isOn;
        // smooth ramp to prevent clicks
        gainNodeRef.current.gain.linearRampToValueAtTime(isOn ? 0.08 : 0, ctx.currentTime + 0.05);
      }, 166);

      intervalIdRef.current = interval;
    } catch (err) {
      console.error("Web Audio API failed or blocked:", err);
    }
  };

  const stopPulse = () => {
    if (intervalIdRef.current) {
      clearInterval(intervalIdRef.current);
      intervalIdRef.current = null;
    }
    if (oscillatorRef.current) {
      try { oscillatorRef.current.stop(); } catch(e){}
      oscillatorRef.current = null;
    }
    if (audioContextRef.current) {
      try { audioContextRef.current.close(); } catch(e){}
      audioContextRef.current = null;
    }
    setIsPlayingSound(false);
  };

  React.useEffect(() => {
    return () => {
      stopPulse();
    };
  }, []);

  return (
    <section id="science" className="py-24 relative bg-[#131314] overflow-hidden border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-mono text-brand-orange uppercase tracking-widest font-semibold mb-3">Neuro-Stimulation Platform</h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6">The Science of 3 Hz</h3>
          <p className="text-base sm:text-lg text-[#c6c5d4] leading-relaxed">
            Standard fatigue alarms are often ignored or cause startled reactions that degrade vehicle control. We utilize neuro-stimulatory frequencies designed for cognitive restoration and non-distracting driver recovery.
          </p>
        </div>

        {/* Content Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="space-y-8">
            
            {/* Card 1 */}
            <div className="flex gap-5 p-6 rounded-2xl bg-[#1c1b1c] border border-white/5 hover:border-brand-blue/30 transition-all duration-300 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue group-hover:scale-110 transition-transform">
                <Radio className="w-6 h-6 text-brand-blue" />
              </div>
              <div>
                <h4 className="text-lg font-display font-semibold text-white mb-2">Resonant Alert Frequency</h4>
                <p className="text-sm text-[#c6c5d4] leading-relaxed">
                  When early signs of drowsiness are detected, the system triggers an alert system pulsating precisely at 3 Hz. This critical frequency is scientifically proven to bypass sensory habituation and directly stimulate the reticular activating system (RAS) in the brainstem.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex gap-5 p-6 rounded-2xl bg-[#1c1b1c] border border-white/5 hover:border-brand-orange/30 transition-all duration-300 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center text-brand-orange group-hover:scale-110 transition-transform">
                <Brain className="w-6 h-6 text-brand-orange" />
              </div>
              <div>
                <h4 className="text-lg font-display font-semibold text-white mb-2">Cognitive Re-engagement</h4>
                <p className="text-sm text-[#c6c5d4] leading-relaxed">
                  Instead of a jarring, standard alarm noise that triggers a startle-panic response, the 3 Hz carrier pulse encourages immediate cognitive re-centering. It safely guides drivers to regain focus, allowing them to remain calm while navigating to a safe stopping point.
                </p>
              </div>
            </div>

          </div>

          {/* Right Visualizer Column */}
          <div className="flex flex-col items-center">
            <div className="w-full max-w-lg bg-[#1c1b1c] border border-white/5 rounded-2xl p-8 relative overflow-hidden shadow-2xl flex flex-col justify-between min-h-[360px]">
              
              {/* Subtle visual grid */}
              <div className="absolute inset-x-0 top-0 h-48 bg-radial from-brand-blue/10 to-transparent pointer-events-none" />

              <div className="flex items-center justify-between mb-8 relative z-10">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-ping" />
                  <span className="text-[10px] sm:text-xs font-mono text-white/50 uppercase tracking-widest">Acoustic Signal Pulse Spectrum</span>
                </div>
                <span className="text-xs font-sans text-brand-orange bg-brand-orange/10 px-2 py-1 rounded border border-brand-orange/20 font-semibold uppercase">Restoration active</span>
              </div>

              {/* Pulsing Visual Wave Bars */}
              <div className="flex items-end justify-center space-x-2 sm:space-x-3 h-40 mb-8 px-4">
                {[12, 24, 18, 38, 28, 48, 44, 30, 48, 32, 20, 10].map((height, idx) => {
                  // Determine customized delay and colors
                  const colorClass = idx % 3 === 0 
                    ? 'bg-brand-orange' 
                    : idx % 2 === 0 
                      ? 'bg-brand-blue' 
                      : 'bg-[#bec2ff]';
                  
                  return (
                    <div 
                      key={idx}
                      className={`w-3.5 sm:w-5 rounded-full ${colorClass} transition-all duration-300 opacity-80`}
                      style={{
                        height: `${height}%`,
                        animationName: 'wavePulse',
                        animationDuration: '0.66s',
                        animationIterationCount: 'infinite',
                        animationTimingFunction: 'ease-in-out',
                        animationDelay: `${idx * 0.05}s`,
                        animationPlayState: isPlayingSound ? 'running' : 'paused'
                      }}
                    />
                  );
                })}
              </div>

              {/* Wave pulse animation hack */}
              <style>{`
                @keyframes wavePulse {
                  0%, 100% { transform: scaleY(1); }
                  50% { transform: scaleY(0.4); }
                }
              `}</style>

              <div className="relative z-10 border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <div className="text-base font-display font-semibold text-white tracking-wide">3.0 Hz Optimized Pulse</div>
                  <div className="text-xs font-mono text-white/40 mt-1">Simulated Neuro-carrier Wave (220 Hz Modulation)</div>
                </div>

                <button
                  onClick={toggleSound}
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-sans tracking-wide uppercase font-semibold border transition-all duration-300 w-full sm:w-auto justify-center cursor-pointer ${
                    isPlayingSound 
                      ? 'bg-brand-orange text-black border-brand-orange hover:bg-brand-orange/80' 
                      : 'bg-white/5 text-white border-white/10 hover:bg-white/10 hover:border-white/25'
                  }`}
                >
                  {isPlayingSound ? (
                    <>
                      <Pause className="w-4 h-4 fill-black" />
                      <span>Stop Frequency</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 text-brand-orange fill-brand-orange" />
                      <span>Test neuro-acoustic</span>
                    </>
                  )}
                </button>
              </div>

            </div>

            <div className="mt-4 flex items-center space-x-2 text-xs font-mono text-white/40">
              <Info className="w-4 h-4 text-brand-blue" />
              <span>Click to play/pause the actual scientific 3 Hz acoustic wave simulation.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
