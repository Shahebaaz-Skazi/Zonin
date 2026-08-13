import React from 'react';
import { User, Shield, Bike, Star, Award, Phone, LogOut, CheckCircle2 } from 'lucide-react';
import { MOCK_RIDER_PROFILE } from '../../data/mockData';

export const RiderProfile = () => {
  return (
    <div className="w-full min-h-full bg-[#1A1A2E] text-white p-4 space-y-4 pb-24 overflow-y-auto">
      {/* Header Profile Card */}
      <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-amber text-navy font-black text-xl flex items-center justify-center border-2 border-white shadow-lg">
          RK
        </div>

        <div>
          <h2 className="text-base font-black text-white">{MOCK_RIDER_PROFILE.name}</h2>
          <p className="text-xs text-slate-400">{MOCK_RIDER_PROFILE.phone}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="px-2 py-0.5 bg-mint/20 text-mint font-bold text-[10px] rounded">
              Verified Rider
            </span>
            <span className="text-xs font-black text-amber flex items-center gap-0.5">
              <Star className="w-3.5 h-3.5 fill-amber" /> 4.8★
            </span>
          </div>
        </div>
      </div>

      {/* Vehicle Info */}
      <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2 text-xs">
        <div className="text-xs font-black text-slate-300 uppercase tracking-wider mb-1">Vehicle Details</div>
        <div className="flex justify-between text-slate-300">
          <span>Vehicle Make & Model:</span>
          <strong className="text-white">Honda Activa 6G</strong>
        </div>
        <div className="flex justify-between text-slate-300">
          <span>Registration Number:</span>
          <strong className="text-amber font-mono">MH-14 EV 4521</strong>
        </div>
        <div className="flex justify-between text-slate-300">
          <span>Assigned Phase:</span>
          <strong className="text-mint">B1-A4 (Kalewadi)</strong>
        </div>
      </div>

      {/* Performance Scorecard */}
      <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-3">
        <div className="text-xs font-black text-slate-300 uppercase tracking-wider">Rider Performance</div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2.5 bg-white/5 rounded-xl border border-white/10">
            <div className="text-base font-black text-mint">98%</div>
            <div className="text-[9px] text-slate-400 font-bold">On-Time Rate</div>
          </div>
          <div className="p-2.5 bg-white/5 rounded-xl border border-white/10">
            <div className="text-base font-black text-amber">94%</div>
            <div className="text-[9px] text-slate-400 font-bold">Acceptance Rate</div>
          </div>
          <div className="p-2.5 bg-white/5 rounded-xl border border-white/10">
            <div className="text-base font-black text-purple-400">4.8★</div>
            <div className="text-[9px] text-slate-400 font-bold">Customer Rating</div>
          </div>
        </div>
      </div>

      {/* Document Verification Checklist */}
      <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2 text-xs">
        <div className="text-xs font-black text-slate-300 uppercase tracking-wider mb-2">Verified Documents</div>
        {['Aadhaar & Face KYC', 'Driving License', 'Vehicle RC Book', 'Bank Account Verified'].map((doc) => (
          <div key={doc} className="flex items-center justify-between text-slate-300">
            <span>{doc}</span>
            <span className="text-mint font-bold flex items-center gap-1 text-[10px]">
              <CheckCircle2 className="w-3.5 h-3.5" /> VERIFIED
            </span>
          </div>
        ))}
      </div>

      {/* Safety SOS */}
      <button className="w-full py-3 bg-rose-600/90 hover:bg-rose-600 text-white font-black text-xs rounded-xl shadow flex items-center justify-center gap-2 border border-rose-400 uppercase tracking-wider">
        <Shield className="w-4 h-4" />
        <span>Emergency Rider SOS Button</span>
      </button>
    </div>
  );
};
