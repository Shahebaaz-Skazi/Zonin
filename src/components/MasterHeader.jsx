import React, { useState } from 'react';
import { useDemo } from '../context/DemoContext';
import { 
  Presentation, 
  ShoppingBag, 
  Store, 
  Bike, 
  RotateCcw, 
  Smartphone, 
  Monitor, 
  Zap, 
  CheckCircle2, 
  Clock, 
  PackageCheck,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export const MasterHeader = ({ isMobileFrame, setIsMobileFrame }) => {
  const { currentView, setCurrentView, activeOrder, resetDemoState, shopTimerSeconds, isShopTimerRunning } = useDemo();
  const [isExpanded, setIsExpanded] = useState(true);

  const getStatusBadge = () => {
    if (!activeOrder) return null;
    switch (activeOrder.status) {
      case 'PLACED':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-full text-xs font-semibold animate-pulse">
            <Clock className="w-3.5 h-3.5" />
            30s Shop Notification Active ({shopTimerSeconds}s)
          </span>
        );
      case 'PREP_PACKING':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full text-xs font-semibold">
            <PackageCheck className="w-3.5 h-3.5" />
            Shopkeeper Packing Items ({activeOrder.packedItems.length}/{activeOrder.items.length})
          </span>
        );
      case 'READY':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full text-xs font-semibold">
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            Order Packed & Ready for Pickup
          </span>
        );
      case 'RIDER_ASSIGNED':
      case 'PICKED_UP':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/40 rounded-full text-xs font-semibold">
            <Bike className="w-3.5 h-3.5 text-purple-400" />
            Rider En Route to Delivery
          </span>
        );
      case 'DELIVERED':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-mint/20 text-mint-light border border-mint/40 rounded-full text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5 text-mint" />
            Delivered & Paid
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0F0F1D]/95 backdrop-blur-md border-b border-white/10 text-white shadow-2xl">
      <div className="max-w-7xl mx-auto px-3 py-2 flex items-center justify-between gap-2">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => setCurrentView('pitch')}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-rose-600 flex items-center justify-center font-black text-white text-base shadow-glow-accent">
              Z
            </div>
            <span className="font-extrabold text-lg tracking-wider text-white">
              ZONIN<span className="text-accent">.</span>
            </span>
          </div>
          <span className="hidden md:inline-block px-2 py-0.5 bg-white/10 text-slate-300 rounded text-[11px] font-semibold tracking-wide uppercase">
            Series A Pitch Suite
          </span>
        </div>

        {/* Navigation Modules Switcher */}
        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setCurrentView('pitch')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentView === 'pitch'
                ? 'bg-accent text-white shadow-glow-accent'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Presentation className="w-4 h-4" />
            <span>Pitch Deck</span>
          </button>

          <button
            onClick={() => setCurrentView('customer')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentView === 'customer'
                ? 'bg-accent text-white shadow-glow-accent'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Customer App</span>
          </button>

          <button
            onClick={() => setCurrentView('shopkeeper')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentView === 'shopkeeper'
                ? 'bg-mint text-navy font-extrabold shadow-glow-mint'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Store className="w-4 h-4" />
            <span>Shopkeeper App</span>
          </button>

          <button
            onClick={() => setCurrentView('delivery')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentView === 'delivery'
                ? 'bg-amber text-navy font-extrabold'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Bike className="w-4 h-4" />
            <span>Delivery App</span>
          </button>
        </div>

        {/* Right side controls & order status badge */}
        <div className="flex items-center gap-2">
          {getStatusBadge()}

          {/* Reset Demo Data */}
          <button
            onClick={resetDemoState}
            title="Reset Demo State"
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white/5 hover:bg-white/15 border border-white/10 rounded-lg text-xs text-slate-300 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline text-[11px]">Reset Demo</span>
          </button>

          {/* Frame Mode Toggle (only relevant for mobile app views) */}
          {currentView !== 'pitch' && (
            <button
              onClick={() => setIsMobileFrame(!isMobileFrame)}
              title={isMobileFrame ? "Switch to Full View" : "Switch to Mobile Frame"}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white/5 hover:bg-white/15 border border-white/10 rounded-lg text-xs text-slate-300 transition"
            >
              {isMobileFrame ? <Monitor className="w-3.5 h-3.5 text-accent" /> : <Smartphone className="w-3.5 h-3.5 text-mint" />}
              <span className="hidden lg:inline text-[11px]">
                {isMobileFrame ? "Full Screen" : "Phone Frame"}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
