import React from 'react';
import { Target, TrendingUp, Users, Store } from 'lucide-react';

export const Slide6MarketOpportunity = () => {
  return (
    <div className="w-full min-h-[480px] flex flex-col justify-between p-4 space-y-5">
      {/* Header */}
      <div>
        <span className="px-3 py-1 bg-mint/20 border border-mint/40 rounded-full text-mint font-black text-xs uppercase tracking-widest">
          MARKET OPPORTUNITY
        </span>
        <h2 className="text-3xl font-black text-white mt-2">
          ₹240 Crore Reachable Market in Pune Alone
        </h2>
      </div>

      {/* Concentric Circles TAM / SAM / SOM */}
      <div className="grid md:grid-cols-3 gap-4">
        
        <div className="bg-white/5 p-5 rounded-2xl border border-white/10 text-center space-y-2">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">TAM</span>
          <div className="text-3xl font-black text-white">₹45 Lakh Cr</div>
          <div className="text-xs font-bold text-slate-300">India Total Grocery Market</div>
          <p className="text-[10px] text-slate-400">60% of average Indian household expenditure</p>
        </div>

        <div className="bg-white/5 p-5 rounded-2xl border border-amber/40 text-center space-y-2">
          <span className="text-[10px] font-black text-amber uppercase tracking-widest block">SAM</span>
          <div className="text-3xl font-black text-amber">₹1.2 Lakh Cr</div>
          <div className="text-xs font-bold text-slate-300">Urban Hyperlocal Tier 1-2</div>
          <p className="text-[10px] text-slate-400">100+ Tier 1 & Tier 2 Indian cities</p>
        </div>

        <div className="bg-mint/10 p-5 rounded-2xl border border-mint/50 text-center space-y-2 shadow-glow-mint">
          <span className="text-[10px] font-black text-mint uppercase tracking-widest block">SOM (PUNE + PCMC)</span>
          <div className="text-3xl font-black text-mint-light">₹240 Crore</div>
          <div className="text-xs font-extrabold text-white">Year 1-2 Reachable Market</div>
          <p className="text-[10px] text-mint">50,000 active Pune households</p>
        </div>

      </div>

      {/* Pune Metrics Bar */}
      <div className="grid grid-cols-4 gap-2 text-center text-xs">
        <div className="bg-white/5 p-3 rounded-xl border border-white/10">
          <div className="text-base font-black text-white">73 Lakh</div>
          <div className="text-[10px] text-slate-400 font-bold">Pune Population</div>
        </div>
        <div className="bg-white/5 p-3 rounded-xl border border-white/10">
          <div className="text-base font-black text-amber">85,000+</div>
          <div className="text-[10px] text-slate-400 font-bold">Active Kiranas</div>
        </div>
        <div className="bg-white/5 p-3 rounded-xl border border-white/10">
          <div className="text-base font-black text-mint">₹3,800</div>
          <div className="text-[10px] text-slate-400 font-bold">Avg Monthly Spend</div>
        </div>
        <div className="bg-white/5 p-3 rounded-xl border border-white/10">
          <div className="text-base font-black text-accent">₹22.8 Cr</div>
          <div className="text-[10px] text-slate-400 font-bold">Year 1 Projected GMV</div>
        </div>
      </div>
    </div>
  );
};
