import React, { useState } from 'react';
import { CheckCircle2, Calendar, Rocket, MapPin, Award } from 'lucide-react';

export const Slide9TractionRoadmap = () => {
  const [selectedQuarter, setSelectedQuarter] = useState('Q1 2026');

  const roadmap = [
    {
      q: 'Q1 2026',
      title: 'Pilot Launch in B1-A4',
      target: '5 Shops • 3 Riders • 200 Beta Customers',
      desc: 'Launch pilot in Kalewadi Phase (B1-A4). Validate 30s auction mechanism & POS WhatsApp bill funnel.'
    },
    {
      q: 'Q2 2026',
      title: 'PCMC Phase Expansion',
      target: '30 Shops • 20 Riders • 2,500 Customers',
      desc: 'Expand across Wakad, Pimple Saudagar, Chinchwad, and Nigdi phases.'
    },
    {
      q: 'Q3 2026',
      title: 'PMC Metro Entry',
      target: '80 Shops • 60 Riders • 10,000 Customers',
      desc: 'Launch Baner, Aundh, Kothrud, and Viman Nagar zones in Pune Municipal Corporation.'
    },
    {
      q: 'Q4 2026',
      title: 'Full Pune Coverage',
      target: '300+ Shops • 200+ Riders • ₹4.5 Cr GMV',
      desc: 'All 27 Pune & PCMC phases fully operational. Double-order system fully optimized.'
    },
    {
      q: '2027',
      title: 'Tier-2 Maharashtra Expansion',
      target: 'Nashik • Kolhapur • Chhatrapati Sambhajinagar',
      desc: 'Replicate operational phase blueprint across Tier-2 cities in Maharashtra.'
    }
  ];

  return (
    <div className="w-full min-h-[480px] flex flex-col justify-between p-4 space-y-5">
      {/* Header */}
      <div>
        <span className="px-3 py-1 bg-amber/20 border border-amber/40 rounded-full text-amber font-black text-xs uppercase tracking-widest">
          TRACTION & SCALING ROADMAP
        </span>
        <h2 className="text-3xl font-black text-white mt-2">
          From Kalewadi Pilot to Full Pune Coverage
        </h2>
      </div>

      {/* Current Validation Checklist */}
      <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex flex-wrap gap-4 text-xs font-bold text-slate-200">
        <div className="flex items-center gap-1.5 text-mint">
          <CheckCircle2 className="w-4 h-4 text-mint" /> Product Architecture Complete
        </div>
        <div className="flex items-center gap-1.5 text-mint">
          <CheckCircle2 className="w-4 h-4 text-mint" /> All 3 App Prototypes Ready
        </div>
        <div className="flex items-center gap-1.5 text-mint">
          <CheckCircle2 className="w-4 h-4 text-mint" /> 27 Pune Phases Mapped
        </div>
        <div className="flex items-center gap-1.5 text-amber">
          <CheckCircle2 className="w-4 h-4 text-amber" /> 12 Kiranas in LOI Pipeline
        </div>
      </div>

      {/* Interactive Roadmap Timeline */}
      <div className="grid md:grid-cols-5 gap-2.5">
        {roadmap.map((item) => (
          <div
            key={item.q}
            onClick={() => setSelectedQuarter(item.q)}
            className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
              selectedQuarter === item.q
                ? 'bg-amber text-navy border-amber shadow-lg scale-105 font-black'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            <div>
              <span className={`text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded ${
                selectedQuarter === item.q ? 'bg-navy text-amber' : 'bg-white/10 text-amber'
              }`}>
                {item.q}
              </span>
              <h4 className="text-xs font-black mt-2 leading-tight">{item.title}</h4>
            </div>

            <p className={`text-[10px] mt-2 font-medium leading-snug ${
              selectedQuarter === item.q ? 'text-navy font-bold' : 'text-slate-400'
            }`}>
              {item.target}
            </p>
          </div>
        ))}
      </div>

      {/* Selected Quarter Detail Banner */}
      <div className="p-4 bg-navy-dark border border-mint/40 rounded-2xl text-xs text-slate-200 flex items-center justify-between">
        <div>
          <span className="font-black text-mint uppercase">{selectedQuarter} Milestone Focus:</span>
          <p className="text-slate-300 text-xs mt-0.5">
            {roadmap.find((r) => r.q === selectedQuarter)?.desc}
          </p>
        </div>
        <Rocket className="w-6 h-6 text-mint flex-shrink-0" />
      </div>
    </div>
  );
};
