import React, { useState, useEffect } from 'react';
import { Bike, MapPin, IndianRupee, Clock, ArrowRight, Check } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

export const IncomingDeliveryOverlay = ({ onAccept }) => {
  const { activeOrder, acceptDelivery } = useDemo();
  const [seconds, setSeconds] = useState(20);

  useEffect(() => {
    let timer = null;
    if (seconds > 0) {
      timer = setInterval(() => setSeconds((s) => s - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [seconds]);

  if (!activeOrder) return null;

  const handleAccept = () => {
    acceptDelivery();
    onAccept();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0F0F1D]/95 backdrop-blur-xl text-white flex flex-col justify-between p-5 animate-bounce-spring overflow-y-auto">
      {/* Header */}
      <div className="text-center pt-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-mint/20 border border-mint/40 rounded-full text-mint text-xs font-black uppercase tracking-widest live-green-pulse mb-2">
          <Bike className="w-4 h-4 animate-bounce" />
          <span>NEW DELIVERY REQUEST</span>
        </div>
        <h1 className="text-2xl font-black">Delivery Earnings: <span className="text-mint text-3xl">₹40</span></h1>
        <p className="text-xs text-slate-300">Phase B1-A4 • Total Route: 1.8 km (12 mins)</p>
      </div>

      {/* 20s Countdown Circle */}
      <div className="flex flex-col items-center justify-center my-4">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="64" cy="64" r="54" stroke="currentColor" strokeWidth="8" className="text-slate-800" fill="transparent" />
            <circle
              cx="64"
              cy="64"
              r="54"
              stroke="currentColor"
              strokeWidth="8"
              className="text-accent transition-all duration-1000"
              fill="transparent"
              strokeDasharray={339}
              strokeDashoffset={339 - (339 * seconds) / 20}
              strokeLinecap="round"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-3xl font-black font-mono text-accent">{seconds}s</span>
            <span className="text-[9px] uppercase font-bold text-slate-400">Accept Ring</span>
          </div>
        </div>
      </div>

      {/* Route Detail Card */}
      <div className="bg-white/10 p-4 rounded-2xl border border-white/10 space-y-3">
        {/* Pickup */}
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-amber text-navy font-bold flex items-center justify-center flex-shrink-0 text-xs">
            🏪
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-bold">PICKUP FROM SHOP</div>
            <div className="text-xs font-black text-white">{activeOrder.shop.name}</div>
            <div className="text-[10px] text-slate-300">{activeOrder.shop.locality} (0.4 km away)</div>
          </div>
        </div>

        <div className="border-l-2 border-dashed border-slate-600 ml-3.5 h-4" />

        {/* Delivery */}
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-accent text-white font-bold flex items-center justify-center flex-shrink-0 text-xs shadow-glow-accent">
            📍
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-bold">DELIVER TO CUSTOMER</div>
            <div className="text-xs font-black text-white">{activeOrder.customerName}</div>
            <div className="text-[10px] text-slate-300">Kalewadi Main Road (1.4 km from shop)</div>
          </div>
        </div>
      </div>

      {/* Action CTA */}
      <div className="space-y-2 pt-2">
        <button
          onClick={handleAccept}
          className="w-full py-4 bg-mint hover:bg-mint-dark text-navy font-black text-base rounded-cta uppercase tracking-wider shadow-glow-mint transition flex items-center justify-center gap-2 cursor-pointer animate-pulse"
        >
          <Check className="w-6 h-6 stroke-[3]" />
          <span>ACCEPT DELIVERY (₹40)</span>
        </button>

        <button className="w-full py-2 text-xs font-bold text-slate-400 hover:text-white transition text-center">
          Skip Request
        </button>
      </div>
    </div>
  );
};
