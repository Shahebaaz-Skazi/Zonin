import React from 'react';
import { Store, Bike, AlertTriangle, ShieldAlert } from 'lucide-react';

export const Slide3ProblemShopRider = () => {
  return (
    <div className="w-full min-h-[480px] flex flex-col justify-between p-4 space-y-6">
      {/* Header */}
      <div>
        <span className="px-3 py-1 bg-amber/20 border border-amber/40 rounded-full text-amber font-black text-xs uppercase tracking-widest">
          THE PROBLEM — SHOP OWNERS & RIDERS
        </span>
        <h2 className="text-3xl font-black text-white mt-2">
          Dark Stores Destroy Kiranas. Long Trips Burn Out Riders.
        </h2>
      </div>

      {/* Two Columns */}
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Column 1: Shop Owners */}
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <Store className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">Kirana Shop Owners</h3>
              <p className="text-xs text-slate-400">85,000+ Stores in Pune & PCMC</p>
            </div>
          </div>

          <ul className="space-y-2.5 text-xs text-slate-300">
            <li className="flex items-start gap-2">
              <span className="text-rose-400 font-bold">✖</span>
              <span><strong>Footfall Collapse:</strong> Kirana owners earn ₹25,000-60,000/month. Dark store warehouses siphon away their loyal neighborhood customers.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-400 font-bold">✖</span>
              <span><strong>Zero Tech Infrastructure:</strong> Kiranas have stock and fast fulfillment capacity, but no app to accept online orders.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-400 font-bold">✖</span>
              <span><strong>No Marketing Funnel:</strong> Unable to reach nearby apartment societies.</span>
            </li>
          </ul>
        </div>

        {/* Column 2: Delivery Riders */}
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber/20 text-amber flex items-center justify-center">
              <Bike className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">Delivery Partners</h3>
              <p className="text-xs text-slate-400">High Risk & Long Mileage</p>
            </div>
          </div>

          <ul className="space-y-2.5 text-xs text-slate-300">
            <li className="flex items-start gap-2">
              <span className="text-amber font-bold">✖</span>
              <span><strong>Extreme Distance Travel:</strong> Riders travel 8-12km to central dark store warehouses, leading to fuel burn & low net earnings.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber font-bold">✖</span>
              <span><strong>Single Order Cap:</strong> Most apps cap riders to 1 delivery per trip, creating high fatigue.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber font-bold">✖</span>
              <span><strong>ZONIN Solution:</strong> Riders operate in 2km phase radius, bundling 2 orders per trip with double earnings!</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="p-3.5 bg-mint/20 border border-mint/40 rounded-2xl text-center text-xs font-black text-mint uppercase tracking-wider">
        One Problem. Three Victims. One Solution: ZONIN.
      </div>
    </div>
  );
};
