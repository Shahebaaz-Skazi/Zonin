import React from 'react';
import { Power, MapPin, Navigation, Bike, Flame, IndianRupee, Zap, Shield, PhoneCall } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { MOCK_RIDER_PROFILE, MOCK_SHOPS } from '../../data/mockData';

export const RiderHomeMap = ({ onStartPickup, onOpenDouble }) => {
  const { riderOnline, setRiderOnline, activeOrder } = useDemo();

  return (
    <div className="w-full h-full min-h-[600px] bg-[#1A1A2E] text-white flex flex-col justify-between relative overflow-hidden">
      
      {/* Top Header Bar */}
      <div className="bg-[#0F0F1D]/90 backdrop-blur border-b border-white/10 px-4 py-3 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-amber text-navy font-black rounded-lg flex items-center justify-center text-xs">
            Z
          </div>
          <div>
            <div className="text-xs font-black tracking-wider flex items-center gap-1">
              ZONIN RIDER <span className="px-1.5 py-0.2 bg-amber/20 text-amber text-[9px] rounded">B1-A4</span>
            </div>
            <div className="text-[10px] text-slate-400">{MOCK_RIDER_PROFILE.name} • Activa 6G</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenDouble}
            className="px-2.5 py-1 bg-accent/20 border border-accent/40 text-accent font-extrabold text-[10px] rounded-full flex items-center gap-1 animate-pulse shadow-glow-accent"
          >
            <Zap className="w-3 h-3" />
            <span>Double System</span>
          </button>
        </div>
      </div>

      {/* 60% Interactive Map Visualizer */}
      <div className="flex-1 bg-slate-900 relative overflow-hidden flex items-center justify-center">
        {/* Map Grid Pattern */}
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#FDCB6E_1px,transparent_1px)] [background-size:16px_16px]" />

        {/* Traffic route line */}
        <svg className="absolute inset-0 w-full h-full">
          <path
            d="M 60 120 Q 180 200 320 280"
            stroke="#00B894"
            strokeWidth="6"
            strokeDasharray="8 8"
            fill="transparent"
            className="animate-pulse"
          />
        </svg>

        {/* Rider Pulsing Blue Dot Pin */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
          <div className="w-10 h-10 rounded-full bg-blue-500/30 border-2 border-blue-400 flex items-center justify-center live-green-pulse">
            <div className="w-5 h-5 rounded-full bg-blue-500 border-2 border-white shadow-lg" />
          </div>
          <span className="text-[9px] font-black bg-navy/90 text-white px-2 py-0.5 rounded-full border border-white/20 mt-1">
            YOU (Kalewadi)
          </span>
        </div>

        {/* Nearby Shop Pins */}
        {MOCK_SHOPS.map((shop, idx) => (
          <div
            key={shop.id}
            className={`absolute flex flex-col items-center z-10 ${
              idx === 0 ? 'top-16 left-12' : idx === 1 ? 'bottom-20 right-14' : 'top-20 right-16'
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-amber text-navy font-bold flex items-center justify-center shadow-lg border border-white">
              🏪
            </div>
            <span className="text-[8px] font-bold bg-black/70 px-1.5 py-0.5 rounded text-slate-200">
              {shop.name.split(' ')[0]}
            </span>
          </div>
        ))}

        {/* Emergency SOS Button */}
        <button className="absolute top-3 right-3 px-3 py-1.5 bg-rose-600/90 text-white text-[10px] font-black rounded-full shadow flex items-center gap-1 border border-rose-400">
          <Shield className="w-3.5 h-3.5" />
          <span>SOS SAFETY</span>
        </button>
      </div>

      {/* 40% Bottom Sheet Overlay */}
      <div className="bg-[#0F0F1D] border-t border-white/10 p-4 space-y-4 shadow-2xl z-20">
        
        {/* Status Toggle Switch */}
        <div className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${
          riderOnline ? 'bg-navy border-mint/40 shadow-glow-mint' : 'bg-slate-900 border-slate-800'
        }`}>
          <div>
            <div className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${riderOnline ? 'bg-mint live-green-pulse' : 'bg-slate-500'}`} />
              <h2 className={`text-sm font-black uppercase tracking-wider ${riderOnline ? 'text-mint' : 'text-slate-400'}`}>
                {riderOnline ? "YOU'RE ONLINE IN B1-A4" : "YOU'RE OFFLINE"}
              </h2>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {riderOnline ? 'Waiting for shopkeeper dispatch alerts...' : 'Go online to receive delivery requests'}
            </p>
          </div>

          <button
            onClick={() => setRiderOnline(!riderOnline)}
            className={`w-16 h-9 rounded-full p-1 transition-all relative ${
              riderOnline ? 'bg-mint' : 'bg-slate-600'
            }`}
          >
            <div className={`w-7 h-7 rounded-full bg-white shadow transition-all ${
              riderOnline ? 'translate-x-7 text-navy font-black' : 'translate-x-0'
            }`} />
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
            <div className="text-sm font-black text-amber">₹{MOCK_RIDER_PROFILE.earningsToday}</div>
            <div className="text-[9px] text-slate-400 uppercase font-bold">Earnings Today</div>
          </div>

          <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
            <div className="text-sm font-black text-mint">{MOCK_RIDER_PROFILE.deliveriesToday}</div>
            <div className="text-[9px] text-slate-400 uppercase font-bold">Deliveries</div>
          </div>

          <div className="bg-white/5 p-2.5 rounded-xl border border-white/10 flex flex-col items-center justify-center">
            <div className="text-sm font-black text-accent flex items-center gap-0.5">
              <Flame className="w-3.5 h-3.5 fill-accent" /> {MOCK_RIDER_PROFILE.streak} Days
            </div>
            <div className="text-[9px] text-slate-400 uppercase font-bold">Streak 🔥</div>
          </div>
        </div>

        {/* Active Order Prompt if shop ready */}
        {activeOrder && activeOrder.status === 'READY' && (
          <button
            onClick={onStartPickup}
            className="w-full py-3.5 bg-mint hover:bg-mint-dark text-navy font-black text-xs rounded-xl shadow-glow-mint uppercase tracking-wider transition animate-bounce"
          >
            Pickup Order Ready at Ganesh Kirana →
          </button>
        )}

      </div>
    </div>
  );
};
