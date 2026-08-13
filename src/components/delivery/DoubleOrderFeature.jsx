import React, { useState } from 'react';
import { ArrowLeft, Zap, Check, Navigation, MapPin, Bike, CheckCircle2, TrendingUp } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

export const DoubleOrderFeature = ({ onBack }) => {
  const { riderDoubleOrderAccepted, setRiderDoubleOrderAccepted } = useDemo();

  return (
    <div className="w-full min-h-full bg-[#1A1A2E] text-white p-4 space-y-4 pb-20 overflow-y-auto">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-1 text-xs font-bold text-slate-300 hover:text-white">
          <ArrowLeft className="w-4 h-4" /> Back to Map
        </button>

        <span className="px-3 py-1 bg-accent/20 border border-accent/40 text-accent font-black text-xs rounded-full live-red-pulse">
          FLAGSHIP FEATURE
        </span>
      </div>

      <div>
        <h1 className="text-xl font-black text-white flex items-center gap-2">
          Double Order System <Zap className="w-5 h-5 text-amber fill-amber animate-bounce" />
        </h1>
        <p className="text-xs text-slate-300">Bundle same-direction deliveries within 2km phase radius</p>
      </div>

      {/* Earnings Comparison Visualizer Card */}
      <div className="bg-gradient-to-r from-navy via-slate-900 to-[#1F1F3D] p-4 rounded-2xl border border-white/10 shadow-lg space-y-3">
        <div className="text-xs font-black text-slate-400 uppercase tracking-wider">Earnings Comparison</div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Single Delivery</span>
            <div className="text-xl font-black text-slate-300">₹40</div>
            <span className="text-[9px] text-slate-500">1.8 km travel</span>
          </div>

          <div className="p-3 bg-mint/20 rounded-xl border border-mint/40 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-mint text-navy font-black text-[8px] px-2 py-0.5 rounded-bl">
              +80% MORE
            </div>
            <span className="text-[10px] font-bold text-mint uppercase">Double Bundled</span>
            <div className="text-2xl font-black text-mint-light">₹72</div>
            <span className="text-[9px] text-mint/80 font-bold">Only +0.6 km detour</span>
          </div>
        </div>
      </div>

      {/* Map Route Overlap Visualization */}
      <div className="bg-slate-900 rounded-2xl h-48 relative overflow-hidden border border-white/10 flex flex-col justify-between p-3">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#00B894_1px,transparent_1px)] [background-size:14px_14px]" />

        <div className="flex justify-between items-center z-10">
          <span className="text-[10px] font-black bg-accent text-white px-2 py-0.5 rounded-full">
            ROUTE OVERLAP DETECTED (85%)
          </span>
          <span className="text-[10px] font-mono text-slate-300">Phase B1-A4</span>
        </div>

        {/* Optimized Multi-Stop Route Flow */}
        <div className="relative z-10 bg-navy/90 p-2.5 rounded-xl border border-white/10 text-xs font-mono flex items-center justify-between text-slate-200">
          <div className="flex items-center gap-1 text-amber">
            <span>Rider</span> → <span>Shop A</span>
          </div>
          <span>→</span>
          <div className="flex items-center gap-1 text-mint">
            <span>Shop B</span>
          </div>
          <span>→</span>
          <div className="flex items-center gap-1 text-accent">
            <span>Cust A</span> → <span>Cust B</span>
          </div>
        </div>

        <div className="text-[10px] text-slate-400 z-10 text-center">
          "Both orders are on Kalewadi Main Road — 0 dead mileage!"
        </div>
      </div>

      {/* Order Cards Split View */}
      <div className="space-y-2">
        <div className="text-xs font-black text-slate-300 uppercase">Bundled Delivery Itinerary</div>

        <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between text-xs">
          <div>
            <span className="text-[9px] text-amber font-bold uppercase">ORDER #1 (IN PROGRESS)</span>
            <div className="font-bold text-white">Ganesh Kirana → Arjun P.</div>
            <div className="text-[10px] text-slate-400">Atta & Spices (₹673 COD)</div>
          </div>
          <span className="font-mono font-black text-mint">₹40</span>
        </div>

        <div className="p-3 bg-accent/10 rounded-xl border border-accent/30 flex items-center justify-between text-xs">
          <div>
            <span className="text-[9px] text-accent font-bold uppercase">ORDER #2 (BONUS BUNDLE)</span>
            <div className="font-bold text-white">Saee Traders → Priya S.</div>
            <div className="text-[10px] text-slate-400">Fortune Oil (Paid Online)</div>
          </div>
          <span className="font-mono font-black text-accent">+₹32 BONUS</span>
        </div>
      </div>

      {/* Accept Both Button */}
      {!riderDoubleOrderAccepted ? (
        <button
          onClick={() => setRiderDoubleOrderAccepted(true)}
          className="w-full py-4 bg-mint hover:bg-mint-dark text-navy font-black text-xs rounded-cta shadow-glow-mint uppercase tracking-wider transition flex items-center justify-center gap-2"
        >
          <Zap className="w-4 h-4 fill-navy" />
          <span>ACCEPT BOTH ORDERS (EARN ₹72)</span>
        </button>
      ) : (
        <div className="p-3 bg-mint/20 border border-mint rounded-xl text-center text-mint font-black text-xs animate-bounce">
          <CheckCircle2 className="w-5 h-5 mx-auto mb-1 text-mint" />
          <span>Double Order Accepted! Route Optimized on Map.</span>
        </div>
      )}
    </div>
  );
};
