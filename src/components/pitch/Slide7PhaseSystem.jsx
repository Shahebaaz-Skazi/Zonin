import React, { useState } from 'react';
import { MapPin, ShieldCheck, Zap, Layers } from 'lucide-react';
import { PUNE_PHASES } from '../../data/mockData';

export const Slide7PhaseSystem = () => {
  const [selectedPhase, setSelectedPhase] = useState(PUNE_PHASES.B1[3]); // B1-A4 Kalewadi default

  return (
    <div className="w-full min-h-[480px] flex flex-col justify-between p-4 space-y-4">
      {/* Header */}
      <div>
        <span className="px-3 py-1 bg-amber/20 border border-amber/40 rounded-full text-amber font-black text-xs uppercase tracking-widest">
          OUR OPERATIONAL MOAT — THE 27 PHASE SYSTEM
        </span>
        <h2 className="text-3xl font-black text-white mt-2">
          Closed-Loop Hyperlocal Density (Pune & PCMC)
        </h2>
      </div>

      <div className="grid md:grid-cols-12 gap-4">
        
        {/* Interactive Map Visualizer (8 cols) */}
        <div className="md:col-span-7 bg-slate-900 rounded-2xl p-4 border border-white/10 shadow-xl relative min-h-[260px] flex flex-col justify-between">
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#00B894_1px,transparent_1px)] [background-size:16px_16px]" />

          <div className="flex justify-between items-center z-10">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-mint text-navy font-black text-[10px] rounded uppercase">
                PCMC B1 (10 Zones)
              </span>
              <span className="px-2 py-0.5 bg-accent text-white font-black text-[10px] rounded uppercase">
                PMC B2 (17 Zones)
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">Total 27 Phases Mapped</span>
          </div>

          {/* Interactive Phase Grid Buttons */}
          <div className="z-10 grid grid-cols-5 gap-1.5 my-auto">
            {PUNE_PHASES.B1.concat(PUNE_PHASES.B2.slice(0, 5)).map((phase) => (
              <button
                key={phase.id}
                onClick={() => setSelectedPhase(phase)}
                className={`p-2 rounded-xl text-center text-xs font-black transition-all ${
                  selectedPhase.id === phase.id
                    ? 'bg-amber text-navy shadow-lg scale-105 border-2 border-white'
                    : 'bg-white/10 text-slate-300 hover:bg-white/20 border border-white/10'
                }`}
              >
                <div>{phase.id}</div>
                <div className="text-[8px] font-normal truncate">{phase.name.split(' ')[0]}</div>
              </button>
            ))}
          </div>

          {/* Active Phase Info Ribbon */}
          <div className="z-10 bg-navy/90 border border-white/10 p-2.5 rounded-xl flex items-center justify-between text-xs">
            <div>
              <span className="font-black text-amber">{selectedPhase.id}: {selectedPhase.name}</span>
              <div className="text-[10px] text-slate-300">{selectedPhase.city} Zone • {selectedPhase.shops} Kirana Partners • {selectedPhase.riders} Riders</div>
            </div>
            <span className="px-2 py-0.5 bg-mint/20 text-mint text-[10px] font-bold rounded">Active Phase</span>
          </div>
        </div>

        {/* Key Operational Insight Sidebar (5 cols) */}
        <div className="md:col-span-5 space-y-3">
          
          <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2">
            <h4 className="text-xs font-black text-amber uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber" />
              Density over Speed
            </h4>
            <p className="text-xs text-slate-300 leading-snug">
              Most platforms optimize for raw speed. We optimize for <strong>neighborhood density</strong>. Each phase operates as an independent closed loop.
            </p>
          </div>

          <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2">
            <h4 className="text-xs font-black text-mint uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-mint" />
              Double Order Bundling
            </h4>
            <p className="text-xs text-slate-300 leading-snug">
              Phases are bounded so that two same-direction orders can be bundled with zero dead mileage. Riders earn 80% more per trip.
            </p>
          </div>

        </div>

      </div>

      <div className="p-3 bg-navy-dark border border-white/10 rounded-2xl text-center text-xs font-mono text-slate-300">
        Operational Moat: "You cannot replicate this phase system with money — you need ground-level street mapping of Pune. We have it."
      </div>
    </div>
  );
};
