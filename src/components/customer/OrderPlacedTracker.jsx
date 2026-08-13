import React, { useEffect } from 'react';
import { CheckCircle2, Clock, MapPin, Phone, ArrowLeft, Bike, Store, Sparkles, Navigation } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

export const OrderPlacedTracker = ({ onBackToHome }) => {
  const { activeOrder, shopTimerSeconds } = useDemo();

  const order = activeOrder || {
    id: 'ZN-849201',
    status: 'PLACED',
    items: [],
    totalAmount: 673,
    placedAt: '19:42',
    shop: { name: 'Ganesh Kirana Stores', locality: 'Kalewadi Main Chowk' },
    rider: { name: 'Ravi Kamble', vehicle: 'Activa MH14 EV 4521' }
  };

  const getStepIndex = () => {
    switch (order.status) {
      case 'PLACED': return 1;
      case 'SHOP_ACCEPTED': return 2;
      case 'PREP_PACKING': return 2;
      case 'READY': return 3;
      case 'RIDER_ASSIGNED': return 4;
      case 'PICKED_UP': return 4;
      case 'DELIVERED': return 5;
      default: return 1;
    }
  };

  const currentStep = getStepIndex();

  const steps = [
    { title: 'Finding Nearby Shop', desc: `30s shop auction window running... (${shopTimerSeconds}s left)`, icon: <Clock className="w-4 h-4" /> },
    { title: 'Shop Accepted & Packing', desc: 'Shopkeeper packing items in bag', icon: <Store className="w-4 h-4" /> },
    { title: 'Order Packed & Ready', desc: 'Order checked & waiting for rider', icon: <Sparkles className="w-4 h-4" /> },
    { title: 'Out for Delivery', desc: 'Rider Ravi K. on scooter MH14 EV 4521', icon: <Bike className="w-4 h-4" /> },
    { title: 'Delivered', desc: 'Items delivered to Flat 204 Kalewadi', icon: <CheckCircle2 className="w-4 h-4" /> },
  ];

  return (
    <div className="w-full min-h-full bg-[#F7F8FC] pb-20">
      {/* Top Bar */}
      <div className="bg-navy text-white p-4 pt-6 pb-8 relative overflow-hidden">
        <div className="flex items-center justify-between mb-4 z-10 relative">
          <button onClick={onBackToHome} className="flex items-center gap-1 text-xs text-slate-300 hover:text-white">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
          <span className="text-[10px] bg-accent/30 text-accent border border-accent/40 px-2 py-0.5 rounded font-mono font-bold">
            LIVE TRACKER
          </span>
        </div>

        {/* Success Header */}
        <div className="flex items-center gap-3 z-10 relative">
          <div className="w-12 h-12 rounded-full bg-mint/20 border-2 border-mint flex items-center justify-center animate-bounce">
            <CheckCircle2 className="w-8 h-8 text-mint" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white">Order Confirmed!</h1>
            <p className="text-xs text-slate-300">Order ID: <strong className="text-mint font-mono">{order.id}</strong></p>
          </div>
        </div>

        {/* Background glow */}
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-2xl" />
      </div>

      <div className="p-4 space-y-4 -mt-4 z-20 relative">
        
        {/* Animated Map Banner */}
        <div className="bg-slate-900 rounded-2xl p-4 border border-white/10 shadow-lg relative overflow-hidden h-36 flex flex-col justify-between">
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#00B894_1px,transparent_1px)] [background-size:12px_12px]" />
          
          <div className="flex justify-between items-center z-10">
            <div className="flex items-center gap-1.5 text-xs text-mint font-bold">
              <Navigation className="w-4 h-4 animate-spin" />
              <span>Live Scooter Navigation</span>
            </div>
            <span className="text-[10px] text-white/80 bg-white/10 px-2 py-0.5 rounded font-mono">
              ETA: ~18 mins
            </span>
          </div>

          {/* Scooter Animation Track */}
          <div className="relative w-full h-1 bg-white/20 rounded my-auto z-10">
            <div
              className="absolute top-1/2 -translate-y-1/2 h-1.5 bg-mint rounded transition-all duration-1000"
              style={{ width: `${(currentStep / 5) * 100}%` }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center shadow-glow-accent transition-all duration-1000"
              style={{ left: `${(currentStep / 5) * 100}%` }}
            >
              <Bike className="w-4 h-4 animate-bounce" />
            </div>
          </div>

          <div className="flex justify-between text-[10px] text-slate-400 z-10">
            <span>Ganesh Kirana (Shop)</span>
            <span>Flat 204 Kalewadi (You)</span>
          </div>
        </div>

        {/* 4-Step Vertical Timeline */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="text-xs font-black text-navy uppercase tracking-wider mb-2">Live Order Status</div>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
            {steps.map((step, idx) => {
              const isCompleted = idx + 1 < currentStep;
              const isActive = idx + 1 === currentStep;

              return (
                <div key={idx} className="relative flex items-start gap-3">
                  {/* Step Dot */}
                  <div
                    className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                      isCompleted
                        ? 'bg-mint text-navy shadow'
                        : isActive
                        ? 'bg-accent text-white ring-4 ring-accent/20 live-red-pulse'
                        : 'bg-slate-200 text-slate-400'
                    }`}
                  >
                    {isCompleted ? '✓' : idx + 1}
                  </div>

                  <div>
                    <h4 className={`text-xs font-bold ${isActive ? 'text-accent text-sm font-black' : isCompleted ? 'text-navy' : 'text-slate-400'}`}>
                      {step.title}
                    </h4>
                    <p className={`text-[11px] ${isActive ? 'text-slate-700 font-semibold' : 'text-slate-400'}`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Support & Action */}
        <div className="flex gap-2">
          <button className="flex-1 py-3 bg-navy text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow">
            <Phone className="w-4 h-4 text-mint" />
            <span>Call Shopkeeper</span>
          </button>
          <button className="flex-1 py-3 bg-slate-200 text-navy rounded-xl font-bold text-xs flex items-center justify-center gap-1.5">
            <Phone className="w-4 h-4 text-accent" />
            <span>Call ZONIN Support</span>
          </button>
        </div>

      </div>
    </div>
  );
};
