import React, { useEffect } from 'react';

export const SplashScreen = ({ onFinish, onSkip }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="w-full h-full min-h-[600px] bg-[#1A1A2E] text-white flex flex-col items-center justify-between p-6 relative overflow-hidden">
      {/* Background glow ambient */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />

      {/* Top skip button */}
      <div className="w-full flex justify-end z-10">
        <button
          onClick={onSkip}
          className="text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-full bg-white/5 border border-white/10 transition"
        >
          Skip
        </button>
      </div>

      {/* Center Logo & Tagline */}
      <div className="flex flex-col items-center justify-center z-10 my-auto text-center">
        {/* Animated Logo Container */}
        <div className="relative flex items-center justify-center mb-6 animate-bounce-spring">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-accent via-rose-600 to-amber-500 flex items-center justify-center shadow-glow-accent">
            <span className="text-5xl font-black text-white tracking-tighter">Z</span>
          </div>
          {/* Live pulsing red indicator */}
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-accent rounded-full border-2 border-[#1A1A2E] live-red-pulse" />
        </div>

        {/* Brand Name */}
        <h1 className="text-4xl font-black tracking-[6px] text-white mb-2 uppercase">
          ZONIN<span className="text-accent">.</span>
        </h1>

        {/* Tagline */}
        <p className="text-sm font-medium text-slate-300 tracking-wider transition-opacity duration-700">
          "Your Kirana. On Your Time."
        </p>

        {/* Pune Subtag */}
        <span className="mt-4 px-3 py-1 bg-white/10 rounded-full text-[11px] font-semibold text-accent border border-accent/30 tracking-widest uppercase">
          Pune Hyperlocal Network
        </span>
      </div>

      {/* Bottom Footer */}
      <div className="z-10 pb-6 text-center">
        <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
          <span className="w-2 h-2 rounded-full bg-mint animate-ping" />
          <span>Connecting 85,000+ Pune Kiranas</span>
        </div>
      </div>
    </div>
  );
};
