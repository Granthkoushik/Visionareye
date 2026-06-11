import { Eye, Mail, Phone, Globe, Shield } from 'lucide-react';

interface FooterProps {
  onRequestDemo: () => void;
  onOpenSpecs: () => void;
  onScrollTo: (id: string) => void;
}

export default function Footer({ onRequestDemo, onOpenSpecs, onScrollTo }: FooterProps) {
  return (
    <footer className="bg-[#0e0e0f] text-white pt-16 pb-12 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          
          {/* Brand/Product statement Column (5 Cols) */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-brand-blue/15 border border-brand-blue/30 flex items-center justify-center">
                <Eye className="w-5 h-5 text-brand-orange" />
              </div>
              <span className="text-lg font-display font-bold tracking-tight">
                Visionar<span className="text-brand-orange">EYE</span>
              </span>
            </div>

            <p className="text-sm text-[#c6c5d4] max-w-sm leading-relaxed font-light">
              Advanced biometric monitoring systems engineered specifically for the next generation of logistics safety, automated vehicle fleets, and industrial drivers' safety.
            </p>

            {/* Direct Contacts Row */}
            <div className="space-y-3 pt-2 text-xs font-mono text-white/50">
              <div className="flex items-center space-x-2 w-max hover:text-white transition-colors cursor-pointer">
                <Mail className="w-4 h-4 text-brand-orange" />
                <span>support@visionareye.com</span>
              </div>
              <div className="flex items-center space-x-2 w-max hover:text-white transition-colors cursor-pointer">
                <Phone className="w-4 h-4 text-brand-blue" />
                <span>+1 (888) 919-BIOM</span>
              </div>
              <div className="flex items-center space-x-2 w-max hover:text-white transition-colors cursor-pointer">
                <Globe className="w-4 h-4 text-[#bec2ff]" />
                <span>visionareye.com</span>
              </div>
            </div>

          </div>

          {/* Spacer (1 Col) */}
          <div className="hidden md:block md:col-span-1" />

          {/* Links columns - Platform (3 Cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-mono text-[#bec2ff] uppercase tracking-wider font-semibold">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm font-sans text-white/60">
              <li>
                <button 
                  onClick={() => onScrollTo('vectors')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Technology overview
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollTo('science')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  The Science of 3Hz
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollTo('simulator')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Live Simulator Suite
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenSpecs}
                  className="hover:text-white transition-colors cursor-pointer text-brand-orange"
                >
                  Model V-009 Blueprints
                </button>
              </li>
            </ul>
          </div>

          {/* Links columns - Legal & Corporate (3 Cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-mono text-[#bec2ff] uppercase tracking-wider font-semibold">
              Legal & Support
            </h4>
            <ul className="space-y-2.5 text-sm font-sans text-white/60">
              <li>
                <button 
                  onClick={() => alert("Terms of Service. Document code: TS-992-VE. Accessible on main servers.")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert("Privacy Guard & Biometrics Policy. Local storage guidelines strictly active.")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button 
                  onClick={onRequestDemo}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Pilot Licensing Info
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert("Support Desk active. Ticket priority initialized under team triage.")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Submit Support Ticket
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower row */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-[#00ff88]" />
            <span>© 2026 VisionarEYE Biometrics. All rights reserved.</span>
          </div>

          <div className="flex space-x-6">
            <span className="hover:text-white transition-colors">Firmware v9.42-Stable</span>
            <span className="text-[#00ff88]">ISO-26262 ASIL-B Safety Standards Cert</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
