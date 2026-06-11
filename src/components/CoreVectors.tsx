import { Eye, Clock, Activity, ShieldAlert, Cpu, Sparkles } from 'lucide-react';

export default function CoreVectors() {
  const vectors = [
    {
      icon: Eye,
      title: "Eye Tracking",
      description: "Infrared-assisted sensors track pupil dilation and optical gaze direction even in absolute darkness or through polarized glasses. Detects microsaccades and micro-stares.",
      metrics: "PERCLOS (Percentage of Eye Closure)",
      wavelength: "940nm Infra-red",
      colorClass: "group-hover:border-brand-blue/30",
      iconColor: "text-brand-blue",
      badge: "Real-time"
    },
    {
      icon: Clock,
      title: "Blink Rate Analysis",
      description: "Measures continuous blink duration, frequency, and closure times dynamically to categorize drowsiness. Instantly catches micro-sleep transitions.",
      metrics: "Blink Rate Index (BRI)",
      wavelength: "60 FPS Analysis",
      colorClass: "group-hover:border-brand-orange/30",
      iconColor: "text-brand-orange",
      badge: "60 FPS Sampling"
    },
    {
      icon: Activity,
      title: "Posture Monitoring",
      description: "Applies real-time analysis across 68 structural facial landmarks to catch head nodding, slumped shoulders, or yaw-pitch-roll shifts indicating active target micro-nods.",
      metrics: "Landmark Vector Mapping",
      wavelength: "68 Face Landmarks",
      colorClass: "group-hover:border-brand-blue/30",
      iconColor: "text-brand-blue",
      badge: "Telemetry Guard"
    }
  ];

  return (
    <section id="vectors" className="py-24 relative bg-[#0e0e0f] overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute left-[-100px] top-[-100px] w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <span className="text-sm font-mono text-brand-orange uppercase tracking-widest font-semibold block mb-2">Hardware-AI Integration</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6">Core Detection Mechanism</h2>
          <p className="text-base sm:text-lg text-[#c6c5d4] max-w-2xl">
            Our proprietary computer vision stack operates at 60 FPS to analyze microscopic changes in driver behavior across three primary vectors, providing predictive safety before critical moments.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {vectors.map((vec, index) => (
            <div 
              key={index}
              className={`bg-[#1c1b1c] rounded-2xl border border-white/5 p-8 flex flex-col justify-between hover:bg-[#201f20] transition-all duration-300 group hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/70 ${vec.colorClass}`}
            >
              <div>
                
                {/* Header info */}
                <div className="flex items-center justify-between mb-8">
                  <div className={`w-12 h-12 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center transition-colors ${vec.iconColor}`}>
                    <vec.icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono bg-white/5 border border-white/8 px-2.5 py-1 rounded-full text-white/50 tracking-wider font-semibold uppercase">
                    {vec.badge}
                  </span>
                </div>

                {/* Body Text */}
                <h3 className="text-xl font-display font-semibold text-white mb-3 group-hover:text-brand-orange transition-colors">
                  {vec.title}
                </h3>
                <p className="text-sm text-[#c6c5d4] leading-relaxed mb-6 font-light">
                  {vec.description}
                </p>

              </div>

              {/* Vector Stats Summary Details (Bento/Card footer) */}
              <div className="border-t border-white/5 pt-6 mt-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/40">Primary Metric:</span>
                  <span className="text-white font-medium">{vec.metrics}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/40">Frequency:</span>
                  <span className="text-brand-blue font-medium">{vec.wavelength}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
