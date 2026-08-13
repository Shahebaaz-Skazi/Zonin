import React, { useState } from 'react';
import { Store, CheckCircle2, ShieldCheck, Upload, ArrowRight, Clock, FileText } from 'lucide-react';
import { MOCK_SHOP_OWNER, PUNE_PHASES } from '../../data/mockData';

export const ShopOnboarding = ({ onApproved }) => {
  const [step, setStep] = useState(1);

  // Form states
  const [name, setName] = useState(MOCK_SHOP_OWNER.name);
  const [shopName, setShopName] = useState(MOCK_SHOP_OWNER.shopName);
  const [phase, setPhase] = useState('B1-A4');
  const [gstin, setGstin] = useState(MOCK_SHOP_OWNER.gstin);
  const [isVerifyingAadhaar, setIsVerifyingAadhaar] = useState(false);
  const [aadhaarDone, setAadhaarDone] = useState(true);

  const handleNext = () => setStep((prev) => Math.min(5, prev + 1));

  return (
    <div className="w-full min-h-full bg-[#F7F8FC] p-4 space-y-4 pb-20 overflow-y-auto">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b pb-3">
        <div>
          <h1 className="text-xl font-black text-navy">Kirana Merchant Onboarding</h1>
          <p className="text-xs text-slate-500">Step {step} of 5 • Partner Registration</p>
        </div>
        <span className="px-2.5 py-1 bg-mint/20 text-mint-dark font-black text-xs rounded-full">
          ZONIN Merchant
        </span>
      </div>

      {/* Step Progress Bar */}
      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
        <div
          className="h-full bg-mint transition-all duration-500"
          style={{ width: `${(step / 5) * 100}%` }}
        />
      </div>

      {/* Step 1: Personal Info */}
      {step === 1 && (
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <h3 className="text-sm font-black text-navy uppercase">Step 1: Personal Information</h3>

          <div>
            <label className="text-[11px] font-bold text-slate-600 block mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs font-semibold text-navy"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 block mb-1">Mobile Number (with OTP)</label>
            <input
              type="tel"
              value="+91 94220 12345"
              readOnly
              className="w-full p-2.5 bg-slate-100 border rounded-xl text-xs font-bold text-slate-500"
            />
          </div>

          <button
            onClick={handleNext}
            className="w-full py-3.5 bg-accent hover:bg-accent-hover text-white font-extrabold text-xs rounded-xl shadow-glow-accent uppercase transition flex items-center justify-center gap-1"
          >
            <span>Next: Shop Info</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Step 2: Shop Info */}
      {step === 2 && (
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <h3 className="text-sm font-black text-navy uppercase">Step 2: Shop Details & Location</h3>

          <div>
            <label className="text-[11px] font-bold text-slate-600 block mb-1">Kirana Shop Name</label>
            <input
              type="text"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs font-semibold text-navy"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 block mb-1">Pune Phase Assigned</label>
            <select
              value={phase}
              onChange={(e) => setPhase(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs font-bold text-navy"
            >
              {PUNE_PHASES.B1.concat(PUNE_PHASES.B2).map((p) => (
                <option key={p.id} value={p.id}>{p.city}: {p.name} ({p.id})</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleNext}
            className="w-full py-3.5 bg-accent text-white font-extrabold text-xs rounded-xl shadow-glow-accent uppercase transition flex items-center justify-center gap-1"
          >
            <span>Next: Document KYC</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Step 3: Documents & KYC */}
      {step === 3 && (
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <h3 className="text-sm font-black text-navy uppercase">Step 3: Document Verification</h3>

          <div>
            <label className="text-[11px] font-bold text-slate-600 block mb-1">GSTIN Number</label>
            <input
              type="text"
              value={gstin}
              onChange={(e) => setGstin(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs font-mono font-bold text-navy uppercase"
            />
          </div>

          <div className="p-3 bg-mint/10 border border-mint/30 rounded-xl flex items-center justify-between text-xs text-mint-dark font-bold">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-mint" /> Aadhaar OTP Verification
            </span>
            <span>VERIFIED ✓</span>
          </div>

          <button
            onClick={handleNext}
            className="w-full py-3.5 bg-accent text-white font-extrabold text-xs rounded-xl shadow-glow-accent uppercase transition flex items-center justify-center gap-1"
          >
            <span>Next: Review Application</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Step 4: Review & Submit */}
      {step === 4 && (
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <h3 className="text-sm font-black text-navy uppercase">Step 4: Review Application Summary</h3>

          <div className="p-3 bg-slate-50 border rounded-xl text-xs space-y-1">
            <div>Owner: <strong>{name}</strong></div>
            <div>Shop: <strong>{shopName}</strong></div>
            <div>Assigned Phase: <strong>{phase}</strong></div>
            <div>GSTIN: <strong className="font-mono">{gstin}</strong></div>
          </div>

          <button
            onClick={handleNext}
            className="w-full py-3.5 bg-mint hover:bg-mint-dark text-navy font-black text-xs rounded-xl shadow-glow-mint uppercase transition"
          >
            Submit Application for Approval
          </button>
        </div>
      )}

      {/* Step 5: Approval State */}
      {step === 5 && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-3">
          <div className="w-16 h-16 bg-mint/20 border-2 border-mint rounded-full flex items-center justify-center mx-auto text-mint">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-base font-black text-navy">Application Approved!</h3>
          <p className="text-xs text-slate-500">Welcome to ZONIN Merchant Network. You can now access your shop dashboard.</p>

          <button
            onClick={onApproved}
            className="w-full py-3.5 bg-accent text-white font-extrabold text-xs rounded-xl shadow-glow-accent uppercase transition"
          >
            Go to Shopkeeper Dashboard
          </button>
        </div>
      )}
    </div>
  );
};
