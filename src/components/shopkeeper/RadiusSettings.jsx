import React, { useState } from 'react';
import { ArrowLeft, MapPin, Sliders, CheckCircle2 } from 'lucide-react';
import { MOCK_SHOP_OWNER } from '../../data/mockData';

export const RadiusSettings = ({ onBack }) => {
  const [radius, setRadius] = useState(2.5);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="w-full min-h-full bg-[#F7F8FC] pb-24 p-4 space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={onBack} className="p-1 text-slate-600 hover:text-navy">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-black text-navy">Delivery Radius Settings</h1>
          <p className="text-xs text-slate-500">Configure order dispatch boundaries in PCMC</p>
        </div>
      </div>

      {/* Map View Visualizer */}
      <div className="bg-slate-900 rounded-2xl h-56 relative overflow-hidden shadow-lg border border-white/10 flex items-center justify-center">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#00B894_1px,transparent_1px)] [background-size:14px_14px]" />

        {/* Dynamic Radius Overlay Circle */}
        <div
          className="rounded-full border-2 border-mint bg-mint/20 flex items-center justify-center transition-all duration-300 animate-pulse"
          style={{ width: `${radius * 45}px`, height: `${radius * 45}px` }}
        >
          <div className="w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center shadow-glow-accent">
            <MapPin className="w-4 h-4" />
          </div>
        </div>

        <div className="absolute bottom-2 left-3 bg-black/70 backdrop-blur px-2.5 py-1 rounded-md text-[10px] text-white flex items-center gap-1.5 border border-white/10">
          <span className="w-2 h-2 rounded-full bg-mint animate-ping" />
          <span>Active Phase: {MOCK_SHOP_OWNER.phase} (Kalewadi)</span>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <div className="text-xs font-black text-navy uppercase tracking-wider">Set Delivery Radius</div>
          <span className="text-sm font-black text-mint-dark">{radius} km</span>
        </div>

        <input
          type="range"
          min={1}
          max={5}
          step={0.5}
          value={radius}
          onChange={(e) => setRadius(parseFloat(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-mint"
        />

        <div className="flex justify-between text-[10px] font-bold text-slate-400">
          <span>1.0 km (Hyperlocal)</span>
          <span>3.0 km (Standard)</span>
          <span>5.0 km (Max Radius)</span>
        </div>

        <div className="p-3 bg-slate-50 border rounded-xl text-xs space-y-1">
          <div className="font-bold text-navy">Coverage Estimate</div>
          <p className="text-[11px] text-slate-500">
            At {radius} km radius, you will receive orders from Kalewadi, Rahatani, and Pimple Saudagar.
          </p>
        </div>

        {saved && (
          <div className="flex items-center gap-2 p-3 bg-mint/10 border border-mint/30 rounded-xl text-mint-dark text-xs font-bold animate-bounce">
            <CheckCircle2 className="w-4 h-4 text-mint" />
            <span>Delivery Radius Settings Saved Successfully!</span>
          </div>
        )}

        <button
          onClick={handleSave}
          className="w-full py-3.5 bg-mint hover:bg-mint-dark text-navy font-black text-xs rounded-xl uppercase tracking-wider shadow transition"
        >
          Save Radius Settings
        </button>
      </div>
    </div>
  );
};
