import React from 'react';
import { IndianRupee, PieChart, CheckCircle2, Rocket, Smartphone, QrCode } from 'lucide-react';

export const Slide10TheAsk = ({ onLaunchDemo }) => {
  return (
    <div className="w-full min-h-[480px] flex flex-col justify-between p-4 space-y-5 text-center">
      {/* Header Ask */}
      <div>
        <span className="px-4 py-1 bg-accent/20 border border-accent/40 rounded-full text-accent font-black text-xs uppercase tracking-widest live-red-pulse">
          SEED ROUND INVESTMENT OPPORTUNITY
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-white mt-2">
          We are raising <span className="text-amber">₹1 Crore</span> in Seed Capital
        </h2>
        <p className="text-xs text-slate-300">
          Unlocking 3-month runway to full PCMC coverage & 100 onboarded kiranas.
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-4 text-left">
        
        {/* Use of Funds Pie Breakdown (6 cols) */}
        <div className="md:col-span-6 bg-white/5 p-5 rounded-2xl border border-white/10 space-y-3">
          <h3 className="text-xs font-black text-amber uppercase tracking-wider flex items-center gap-1.5">
            <PieChart className="w-4 h-4 text-amber" />
            Use of Funds Breakdown
          </h3>

          <div className="space-y-2 text-xs">
            <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
              <span>💻 Technology & Infra (40%)</span>
              <strong className="text-mint font-mono">₹40 Lakh</strong>
            </div>
            <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
              <span>🛵 Ops & Rider KYC (30%)</span>
              <strong className="text-white font-mono">₹30 Lakh</strong>
            </div>
            <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
              <span>📣 Marketing & Shop Acquisition (20%)</span>
              <strong className="text-amber font-mono">₹20 Lakh</strong>
            </div>
            <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
              <span>⚖️ Legal & Compliance (10%)</span>
              <strong className="text-slate-400 font-mono">₹10 Lakh</strong>
            </div>
          </div>
        </div>

        {/* Milestone Outcomes Card (6 cols) */}
        <div className="md:col-span-6 bg-gradient-to-b from-navy to-[#1F1F3D] p-5 rounded-2xl border border-mint/40 shadow-xl space-y-3">
          <h3 className="text-xs font-black text-mint uppercase tracking-wider">What ₹1 Crore Delivers</h3>

          <div className="space-y-2 text-xs text-slate-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-mint flex-shrink-0" />
              <span>Full PCMC coverage across all 10 B1 phases</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-mint flex-shrink-0" />
              <span>10,000 registered active customers</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-mint flex-shrink-0" />
              <span>100 onboarded kirana merchant partners</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-mint flex-shrink-0" />
              <span>50 dedicated delivery partners on scooters</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-mint flex-shrink-0" />
              <span><strong>₹4.5 Crore projected GMV</strong> in first 6 months</span>
            </div>
          </div>
        </div>

      </div>

      {/* Closing Quote Banner */}
      <div className="p-4 bg-navy-dark border border-amber/40 rounded-2xl space-y-1">
        <p className="text-sm font-extrabold text-amber italic">
          "This isn't just a delivery app. This is the digital infrastructure that brings 85,000 Pune kiranas online for the first time."
        </p>
        <p className="text-[11px] text-slate-400 font-medium">
          Contact: <strong>Sanmesh Walunj (CEO)</strong> • sanmesh@zonin.in • Pune, India
        </p>
      </div>

      {/* Demo Action Button */}
      <div>
        <button
          onClick={onLaunchDemo}
          className="px-6 py-3.5 bg-accent hover:bg-accent-hover text-white font-extrabold text-xs rounded-cta shadow-glow-accent uppercase tracking-wider transition inline-flex items-center gap-2"
        >
          <Smartphone className="w-4 h-4" />
          <span>Launch Live App Prototypes Demo Now</span>
        </button>
      </div>
    </div>
  );
};
