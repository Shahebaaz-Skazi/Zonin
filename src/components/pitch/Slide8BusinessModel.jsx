import React from 'react';
import { IndianRupee, TrendingUp, PieChart, CheckCircle2 } from 'lucide-react';

export const Slide8BusinessModel = () => {
  return (
    <div className="w-full min-h-[480px] flex flex-col justify-between p-4 space-y-5">
      {/* Header */}
      <div>
        <span className="px-3 py-1 bg-mint/20 border border-mint/40 rounded-full text-mint font-black text-xs uppercase tracking-widest">
          BUSINESS MODEL & UNIT ECONOMICS
        </span>
        <h2 className="text-3xl font-black text-white mt-2">
          High Margin Hyperlocal Unit Economics
        </h2>
      </div>

      <div className="grid md:grid-cols-12 gap-4">
        
        {/* 5 Revenue Streams (7 cols) */}
        <div className="md:col-span-7 bg-white/5 p-5 rounded-2xl border border-white/10 space-y-3">
          <h3 className="text-xs font-black text-amber uppercase tracking-wider">5 Diversified Revenue Streams</h3>

          <div className="space-y-2 text-xs">
            <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
              <span>1. Merchant Commission</span>
              <strong className="text-mint font-mono">8-12% GMV Commission</strong>
            </div>
            <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
              <span>2. Hyperlocal Delivery Fee</span>
              <strong className="text-white font-mono">₹15 - ₹25 per order</strong>
            </div>
            <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
              <span>3. Premium Shop Subscriptions</span>
              <strong className="text-amber font-mono">₹499 - ₹999 / month</strong>
            </div>
            <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
              <span>4. POS Bill WhatsApp Marketing</span>
              <strong className="text-cyan-400 font-mono">₹X per Customer Acquisition</strong>
            </div>
            <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
              <span>5. FMCG Brand Insights Data</span>
              <strong className="text-purple-400 font-mono">Phase 2 Brand Intelligence</strong>
            </div>
          </div>
        </div>

        {/* Unit Economics Breakdown Card (5 cols) */}
        <div className="md:col-span-5 bg-gradient-to-b from-navy to-[#1F1F3D] p-5 rounded-2xl border border-mint/40 shadow-xl space-y-3">
          <h3 className="text-xs font-black text-mint uppercase tracking-wider">Unit Economics (per order)</h3>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Average Order Value (AOV):</span>
              <strong className="text-white font-mono">₹480</strong>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Gross Take (Commission + Fee):</span>
              <strong className="text-mint font-mono">₹55</strong>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Rider Payout:</span>
              <strong className="text-rose-400 font-mono">-₹35</strong>
            </div>
            <div className="border-t border-white/10 pt-2 flex justify-between text-sm font-black text-white">
              <span>Net Platform Revenue:</span>
              <strong className="text-mint text-base font-mono">₹20 / order</strong>
            </div>
          </div>

          <div className="p-3 bg-mint/20 border border-mint/40 rounded-xl text-center text-xs font-extrabold text-mint">
            Target at Phase 1 Capacity: 3,000 orders/day → ₹2.19 Cr/year Net Revenue
          </div>
        </div>

      </div>

      <div className="p-3 bg-white/10 border border-white/20 rounded-2xl text-center text-xs font-bold text-slate-200">
        Unit Economics are positive from Day 1 because kiranas provide inventory & packing — zero warehouse overhead.
      </div>
    </div>
  );
};
