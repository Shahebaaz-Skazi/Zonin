import React from 'react';
import { Smartphone, Store, Bike, ShoppingBag, ArrowRight } from 'lucide-react';

export const Slide4SolutionDemo = ({ onLaunchDemo }) => {
  return (
    <div className="w-full min-h-[480px] flex flex-col justify-between p-4 space-y-6">
      {/* Header */}
      <div className="text-center">
        <span className="px-3 py-1 bg-mint/20 border border-mint/40 rounded-full text-mint font-black text-xs uppercase tracking-widest live-green-pulse">
          THE SOLUTION & LIVE PROTOTYPE CUE
        </span>
        <h2 className="text-3xl font-black text-white mt-2">
          The ZONIN Ecosystem: 3 Apps Connected Live
        </h2>
        <p className="text-xs text-slate-300">
          Click any module button below to switch into the fully functional mobile app prototypes.
        </p>
      </div>

      {/* 3 Interactive Phone Mockup Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        
        {/* Customer Phone Mockup Card */}
        <div className="bg-gradient-to-b from-navy to-slate-900 p-5 rounded-2xl border border-accent/40 hover:border-accent transition shadow-xl text-center space-y-3 relative group">
          <div className="w-14 h-14 rounded-2xl bg-accent text-white flex items-center justify-center mx-auto shadow-glow-accent">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h3 className="text-base font-black text-white">1. Customer App</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Orders from nearest Pune kirana. Buys loose items & local brands at real prices.
          </p>

          <button
            onClick={() => onLaunchDemo('customer')}
            className="w-full py-3 bg-accent hover:bg-accent-hover text-white font-extrabold text-xs rounded-xl shadow-glow-accent uppercase tracking-wider transition flex items-center justify-center gap-1.5"
          >
            <span>Launch Customer App</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Shopkeeper Phone Mockup Card */}
        <div className="bg-gradient-to-b from-navy to-slate-900 p-5 rounded-2xl border border-mint/40 hover:border-mint transition shadow-xl text-center space-y-3 relative group">
          <div className="w-14 h-14 rounded-2xl bg-mint text-navy font-black flex items-center justify-center mx-auto shadow-glow-mint">
            <Store className="w-7 h-7" />
          </div>
          <h3 className="text-base font-black text-white">2. Shopkeeper App</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            1-tap online toggle, 30s auction order takeover ring, packing checklist & POS bill generator.
          </p>

          <button
            onClick={() => onLaunchDemo('shopkeeper')}
            className="w-full py-3 bg-mint hover:bg-mint-dark text-navy font-black text-xs rounded-xl shadow-glow-mint uppercase tracking-wider transition flex items-center justify-center gap-1.5"
          >
            <span>Launch Shopkeeper App</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Delivery Phone Mockup Card */}
        <div className="bg-gradient-to-b from-navy to-slate-900 p-5 rounded-2xl border border-amber/40 hover:border-amber transition shadow-xl text-center space-y-3 relative group">
          <div className="w-14 h-14 rounded-2xl bg-amber text-navy font-black flex items-center justify-center mx-auto">
            <Bike className="w-7 h-7" />
          </div>
          <h3 className="text-base font-black text-white">3. Delivery App</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            High-contrast map, 2km phase radius, turn-by-turn guidance, and Double Order bundling.
          </p>

          <button
            onClick={() => onLaunchDemo('delivery')}
            className="w-full py-3 bg-amber hover:bg-amber-dark text-navy font-black text-xs rounded-xl uppercase tracking-wider transition flex items-center justify-center gap-1.5"
          >
            <span>Launch Delivery App</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      <div className="p-3 bg-white/10 border border-white/20 rounded-2xl text-center text-xs font-bold text-slate-200">
        ⚡ All 3 apps sync in real-time on this device with shared simulated state!
      </div>
    </div>
  );
};
