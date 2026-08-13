import React, { useState } from 'react';
import { Bike, ShieldCheck, Camera, CreditCard, ArrowRight, CheckCircle2 } from 'lucide-react';
import { MOCK_RIDER_PROFILE } from '../../data/mockData';

export const RiderOnboarding = ({ onApproved }) => {
  const [step, setStep] = useState(1);

  return (
    <div className="w-full min-h-full bg-[#1A1A2E] text-white p-4 space-y-4 pb-20 overflow-y-auto">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <h1 className="text-xl font-black text-white">Delivery Rider Onboarding</h1>
          <p className="text-xs text-slate-400">Step {step} of 4 • Scooter Partner Registration</p>
        </div>
        <span className="px-2.5 py-1 bg-amber/20 text-amber font-black text-xs rounded-full">
          ZONIN Rider
        </span>
      </div>

      <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
        <div className="h-full bg-amber transition-all duration-500" style={{ width: `${(step / 4) * 100}%` }} />
      </div>

      {step === 1 && (
        <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-3 text-xs">
          <h3 className="font-black text-white uppercase text-sm">Step 1: Personal Details & Face Capture</h3>
          <p className="text-slate-300">Name: <strong>{MOCK_RIDER_PROFILE.name}</strong></p>
          <p className="text-slate-300">Phone: <strong>{MOCK_RIDER_PROFILE.phone}</strong></p>
          
          <div className="p-4 bg-white/5 border border-dashed border-slate-600 rounded-xl text-center space-y-2">
            <Camera className="w-8 h-8 text-amber mx-auto" />
            <div className="font-bold text-white">Live Face Photo Captured</div>
            <span className="text-[9px] text-mint font-bold">VERIFIED ✓</span>
          </div>

          <button onClick={() => setStep(2)} className="w-full py-3.5 bg-amber text-navy font-black rounded-xl">
            Next: Vehicle RC Details
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-3 text-xs">
          <h3 className="font-black text-white uppercase text-sm">Step 2: Scooter Vehicle Details</h3>
          <p className="text-slate-300">Vehicle: <strong>{MOCK_RIDER_PROFILE.vehicle}</strong></p>
          <p className="text-slate-300">License No: <strong>MH14-2022-094120</strong></p>

          <button onClick={() => setStep(3)} className="w-full py-3.5 bg-amber text-navy font-black rounded-xl">
            Next: Bank Payout Account
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-3 text-xs">
          <h3 className="font-black text-white uppercase text-sm">Step 3: Bank Account Card Preview</h3>
          <div className="p-4 bg-gradient-to-br from-navy to-slate-900 border border-white/20 rounded-xl space-y-1 shadow-lg">
            <CreditCard className="w-6 h-6 text-mint mb-2" />
            <div className="font-mono text-white font-bold text-sm">HDFC BANK • **** 8412</div>
            <div className="text-[10px] text-slate-400">Ravi Kamble • IFSC: HDFC0001204</div>
          </div>

          <button onClick={() => setStep(4)} className="w-full py-3.5 bg-mint text-navy font-black rounded-xl">
            Submit & Activate Rider Account
          </button>
        </div>
      )}

      {step === 4 && (
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center space-y-3 text-xs">
          <CheckCircle2 className="w-12 h-12 text-mint mx-auto" />
          <h3 className="text-base font-black text-white">Rider Account Approved!</h3>
          <p className="text-slate-300">You are registered in Phase B1-A4 (Kalewadi). You can now go online.</p>

          <button onClick={onApproved} className="w-full py-3.5 bg-amber text-navy font-black rounded-xl">
            Go to Rider Map
          </button>
        </div>
      )}
    </div>
  );
};
