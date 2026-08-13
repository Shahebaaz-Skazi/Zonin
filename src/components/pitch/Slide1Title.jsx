import React from 'react';
import { Sparkles, MapPin } from 'lucide-react';

export const Slide1Title = () => {
  return (
    <div className="w-full min-h-[480px] flex flex-col justify-between items-center text-center p-6 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/15 rounded-full blur-3xl" />

      {/* Top Pune Badge */}
      <div className="z-10 pt-2">
        <span className="px-4 py-1.5 bg-white/10 backdrop-blur rounded-full text-xs font-black text-amber border border-amber/30 uppercase tracking-widest flex items-center gap-1.5 shadow-sm">
          <MapPin className="w-4 h-4 text-amber" /> Pune & PCMC Hyperlocal Infrastructure
        </span>
      </div>

      {/* Main Logo & Tagline */}
      <div className="z-10 my-auto space-y-4 max-w-3xl">
        <div className="flex items-center justify-center gap-3">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-accent via-rose-600 to-amber-500 flex items-center justify-center font-black text-white text-5xl shadow-glow-accent animate-bounce-spring">
            Z
          </div>
          <h1 className="text-6xl md:text-7xl font-black text-white tracking-[8px] uppercase">
            ZONIN<span className="text-accent">.</span>
          </h1>
        </div>

        <p className="text-2xl md:text-3xl font-extrabold text-amber tracking-wide italic">
          "Your Kirana. On Your Time."
        </p>

        <p className="text-sm md:text-base text-slate-300 max-w-xl mx-auto font-medium leading-relaxed">
          India's first hyperlocal kirana delivery network — built for Bharat, connecting 85,000+ local grocery stores directly with urban households.
        </p>
      </div>

      {/* Founders & Details Footer */}
      <div className="z-10 w-full border-t border-white/10 pt-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-slate-400">
        <div>
          Founders: <strong className="text-white">Sanmesh Walunj (CEO)</strong> • <strong className="text-white">Shehbaz Kazi (CTO)</strong> • <strong className="text-white">Vaishnav Bhume (TLO)</strong>
        </div>

        <div className="flex items-center gap-2 text-mint font-bold">
          <span className="w-2 h-2 rounded-full bg-mint animate-ping" />
          <span>Seed Round Pitch • Pune, Maharashtra</span>
        </div>
      </div>
    </div>
  );
};
