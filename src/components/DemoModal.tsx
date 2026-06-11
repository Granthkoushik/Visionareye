import React from 'react';
import { X, Send, CheckCircle, Info, Users } from 'lucide-react';
import { DemoRequest } from '../types';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  if (!isOpen) return null;

  const [form, setForm] = React.useState<DemoRequest>({
    fullName: '',
    email: '',
    companyName: '',
    fleetSize: '<10 Vehicles',
    phone: '',
    notes: ''
  });

  const [isSuccess, setIsSuccess] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.companyName || !form.phone) {
      alert("Please populate all required fields.");
      return;
    }
    
    setSubmitting(true);
    
    // Simulate API lead ingestion pipeline
    setTimeout(() => {
      // Store locally
      const stored = localStorage.getItem('visionareye_leads');
      const leads = stored ? JSON.parse(stored) : [];
      leads.push({ ...form, id: Date.now(), createdAt: new Date().toISOString() });
      localStorage.setItem('visionareye_leads', JSON.stringify(leads));

      setSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity" 
      />

      {/* Modal Dialog container body */}
      <div className="relative w-full max-w-lg bg-[#201f20] border border-white/8 rounded-2xl shadow-2xl p-6 sm:p-8 z-10 overflow-hidden animate-[scaleUp_0.25s_ease-out]">
        
        {/* Close Button top-right corner */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all"
          aria-label="Close modal dialog"
        >
          <X className="w-5 h-5 text-brand-orange" />
        </button>

        {isSuccess ? (
          // Success viewport
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-[#00ff88]/10 text-[#00ff88] rounded-full flex items-center justify-center mx-auto mb-6 border border-[#00ff88]/20">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-3">Demo Requested Successfully!</h3>
            <p className="text-sm text-[#c6c5d4] max-w-sm mx-auto leading-relaxed mb-8">
              Thank you for trusting VisionarEYE to secure your drivers. One of our safety coordinators will reach out via <span className="text-brand-orange font-mono font-bold">{form.email}</span> within 2 hours to coordinate hardware sandbox logistics.
            </p>
            <button
              onClick={() => {
                setIsSuccess(false);
                setForm({
                  fullName: '',
                  email: '',
                  companyName: '',
                  fleetSize: '<10 Vehicles',
                  phone: '',
                  notes: ''
                });
                onClose();
              }}
              className="w-full sm:w-auto px-8 py-3 bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold font-sans rounded-xl transition-all shadow-md active:scale-95 cursor-pointer"
            >
              Back to Overview
            </button>
          </div>
        ) : (
          // Standard Submit Form
          <div>
            <div className="mb-6">
              <span className="text-xs font-mono text-brand-orange uppercase tracking-widest font-semibold block mb-1">Corporate Safety Solutions</span>
              <h3 className="text-2xl font-display font-bold text-white">Join the Guard</h3>
              <p className="text-xs sm:text-sm text-[#c6c5d4] mt-1">
                Establish direct driver oversight. Complete this deployment brief below and our expert biometrics team will call you instantly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-white/60 uppercase mb-1.5 font-medium">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={e => setForm({ ...form, fullName: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-blue transition-colors focus:ring-1 focus:ring-brand-blue"
                    placeholder="Fleet Coordinator Name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/60 uppercase mb-1.5 font-medium">Business Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-blue transition-colors focus:ring-1 focus:ring-brand-blue"
                    placeholder="name@logistics.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-white/60 uppercase mb-1.5 font-medium">Company Name *</label>
                  <input
                    type="text"
                    required
                    value={form.companyName}
                    onChange={e => setForm({ ...form, companyName: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-blue transition-colors focus:ring-1 focus:ring-brand-blue"
                    placeholder="Logistics Corp Inc"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/60 uppercase mb-1.5 font-medium">Fleet Scale Range</label>
                  <select
                    value={form.fleetSize}
                    onChange={e => setForm({ ...form, fleetSize: e.target.value })}
                    className="w-full bg-[#1c1b1c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-blue transition-colors focus:ring-1 focus:ring-brand-blue"
                  >
                    <option>&lt;10 Vehicles</option>
                    <option>10 - 50 Vehicles</option>
                    <option>50 - 200 Vehicles</option>
                    <option>200+ Vehicles</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-white/60 uppercase mb-1.5 font-medium">Direct Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-blue transition-colors focus:ring-1 focus:ring-brand-blue"
                  placeholder="+1 (555) 019-2834"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-white/60 uppercase mb-1.5 font-medium">Integration Notes (Optional)</label>
                <textarea
                  value={form.notes}
                  onChange={e => setForm({ ...form, notes: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-blue transition-colors focus:ring-1 focus:ring-brand-blue h-20 resize-none"
                  placeholder="Include any fleet details, ELD system specifications, or timing constraints..."
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-xl font-sans text-sm font-semibold text-black bg-brand-orange hover:bg-brand-orange/90 transition-all shadow-lg flex items-center justify-center space-x-2 disabled:opacity-60 cursor-pointer active:scale-98"
                >
                  {submitting ? (
                    <span>Securing Sandbox Channel...</span>
                  ) : (
                    <>
                      <span>Submit Request Integration</span>
                      <Send className="w-4 h-4 ml-1.5" />
                    </>
                  )}
                </button>
              </div>

              {/* GDPR and privacy pledge */}
              <div className="pt-4 border-t border-white/5 flex items-start space-x-2 text-[10px] font-mono text-white/40 leading-relaxed">
                <Info className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                <span>
                  VisionarEYE values confidentiality. Your business profile information is exclusively utilized to construct your custom trial hardware sandbox environment. No tracking cookies are preserved.
                </span>
              </div>

            </form>
          </div>
        )}

      </div>

      <style>{`
        @keyframes scaleUp {
          0% { transform: scale(0.95); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
