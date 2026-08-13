import React from 'react';
import { Clock, Lock, CheckCircle2, Bike, Store, Sparkles } from 'lucide-react';

export const Slide5HowItWorks = () => {
  const steps = [
    { num: '01', title: 'Order Placed', desc: 'Customer places order from nearest kirana catalog' },
    { num: '02', title: '30s Auction Starts', desc: 'Notification fires to all nearby shops in 2km phase' },
    { num: '03', title: '10s Reading Lock', desc: '0-10s locked window forces shops to review items carefully' },
    { num: '04', title: 'First Accept Wins', desc: '10-30s unlocked zone: First store to accept gets order' },
    { num: '05', title: 'Shop Packs Items', desc: 'Shopkeeper checks items off packing list & marks ready' },
    { num: '06', title: 'Rider Delivers', desc: 'Assigned rider picks up & delivers within 20 minutes' },
  ];

  return (
    <div className="w-full min-h-[480px] flex flex-col justify-between p-4 space-y-5">
      {/* Header */}
      <div>
        <span className="px-3 py-1 bg-accent/20 border border-accent/40 rounded-full text-accent font-black text-xs uppercase tracking-widest">
          HOW IT WORKS — THE 30-SECOND AUCTION MAGIC
        </span>
        <h2 className="text-3xl font-black text-white mt-2">
          Fair Competition Engine: 30-Second Shop Window
        </h2>
      </div>

      {/* 6-Step Grid */}
      <div className="grid md:grid-cols-3 gap-3">
        {steps.map((step, idx) => (
          <div key={idx} className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2 hover:border-mint/50 transition">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-black text-amber bg-amber/10 px-2 py-0.5 rounded">
                STEP {step.num}
              </span>
              {idx === 2 && <Lock className="w-3.5 h-3.5 text-slate-400" />}
              {idx === 3 && <Sparkles className="w-3.5 h-3.5 text-mint" />}
            </div>

            <h3 className="text-sm font-black text-white">{step.title}</h3>
            <p className="text-[11px] text-slate-300 leading-snug">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* Differentiator Callout Box */}
      <div className="bg-gradient-to-r from-navy via-slate-900 to-[#1F1F3D] p-4 rounded-2xl border border-mint/40 shadow-lg flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-mint/20 text-mint flex items-center justify-center font-bold flex-shrink-0">
          <Clock className="w-6 h-6" />
        </div>
        <div>
          <h4 className="text-xs font-black text-mint uppercase tracking-wider">WHY THE 30-SECOND AUCTION?</h4>
          <p className="text-[11px] text-slate-200 leading-snug">
            Urgency creates fair competition between shops. The closest and most prepared shopkeeper wins — not the store with the biggest ad budget.
          </p>
        </div>
      </div>
    </div>
  );
};
