import { X, Cpu, Eye, EyeOff, Check, HeartCrack, HelpCircle } from 'lucide-react';

interface SpecsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SpecsDrawer({ isOpen, onClose }: SpecsDrawerProps) {
  if (!isOpen) return null;

  const specifications = [
    {
      title: "Optical & Sensor Parameters",
      items: [
        { label: "Sampling Wavelength", value: "940nm Narrow-Band Infrared" },
        { label: "Frame Capture Frequency", value: "60 FPS (Continuous Micro-mesh)" },
        { label: "Lens Architecture", value: "F/1.8 High-transparency wide focal glass" },
        { label: "Horizontal Field-of-View", value: "110° Optimized Cabin Span" },
        { label: "Ambient Tolerance", value: "Lux 0 (Absolute darkness) to Lux 100,000 (Sunlight)" }
      ]
    },
    {
      title: "Processing & Neural Telemetry",
      items: [
        { label: "On-Board AI Processor", value: "Dual-Core Smart Edge TPU (0.8 TOPS)" },
        { label: "Face Coordinate Mapping", value: "68 Structural Point landmark tracking" },
        { label: "Fatigue Algorithm Model", value: "PERCLOS (Percentage of Eye Closure over time)" },
        { label: "Reaction Trigger Latency", value: "Under 50 milliseconds" },
        { label: "Local Diagnostic Buffer", value: "128MB Secure hardware storage ring" }
      ]
    },
    {
      title: "Neuroacoustic Restoring Speaker",
      items: [
        { label: "Alert Carrier signal", value: "220 Hz low friction sinusoidal wave" },
        { label: "Modulation Pulse Frequency", value: "Exactly 3.0 Hz (Non-habituating)" },
        { label: "Max Volume output", value: "85 dB max with automatic adaptive dampening" },
        { label: "Acoustic Bypass angle", value: "30° focused beam sound projection" }
      ]
    },
    {
      title: "Chassis & Security Standards",
      items: [
        { label: "Vibration Standard test", value: "Heavy-Truck vibration index G-68 compliant" },
        { label: "Thermal Dissipation index", value: "Fanless high thermal-gradient alloy casing" },
        { label: "Power Supply range", value: "DC 12V to 36V vehicle accessory socket" },
        { label: "Safety Certificates", value: "CE / FCC / RoHS / ISO-26262 ASIL-B" }
      ]
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300" 
      />

      {/* Drawer Body panel */}
      <div className="relative w-full max-w-xl bg-[#1c1b1c] border-l border-white/5 h-full flex flex-col shadow-2xl z-10 overflow-hidden animate-[slideLeft_0.3s_ease-out]">
        
        {/* Header toolbar */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-brand-blue/10">
          <div>
            <h3 className="text-xl font-display font-bold text-white">Technical Specs</h3>
            <p className="text-xs text-[#c6c5d4]/60 font-mono mt-1 uppercase">Hardware telemetry blueprint // Model V-009</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg text-white hover:bg-white/5 transition-colors"
            aria-label="Close panel"
          >
            <X className="w-5 h-5 text-brand-orange" />
          </button>
        </div>

        {/* Dynamic specification groups scrollable viewport */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-thin">
          
          {specifications.map((cat, catIdx) => (
            <div key={catIdx} className="space-y-3">
              <h4 className="text-sm font-mono font-bold text-[#bec2ff] uppercase tracking-wider border-b border-white/5 pb-2">
                {cat.title}
              </h4>
              <div className="space-y-4">
                {cat.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="flex justify-between items-baseline gap-4 text-sm font-sans">
                    <span className="text-white/55 font-light leading-relaxed">{item.label}</span>
                    <span className="text-right text-white font-mono text-xs font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Secure Edge TPU notice */}
          <div className="p-4 rounded-xl bg-brand-orange/10 border border-brand-orange/20 text-xs font-mono text-[#c6c5d4] flex items-start space-x-3 mt-6">
            <Cpu className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
            <span className="leading-relaxed">
              <strong>Offline Privacy Notice:</strong> Local optical computing requires no external data storage. All pupillary trends, facial nodes, and PERCLOS indicators are computed natively on-board the hardware to guarantee driver security.
            </span>
          </div>

        </div>

        {/* Quick specs download CTA */}
        <div className="p-6 border-t border-white/5 bg-[#131314]">
          <button 
            onClick={() => {
              alert("Downloading Technical Datasheet (PDF). In production, this targets 'visionareye_datasheet_v9.pdf' securely.");
            }}
            className="w-full py-4 rounded-xl font-sans text-sm font-semibold text-center text-black bg-brand-orange hover:bg-brand-orange/90 transition-colors shadow-lg shadow-brand-orange/10 cursor-pointer"
          >
            Download PDF Specification Kit
          </button>
        </div>

      </div>

      <style>{`
        @keyframes slideLeft {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
