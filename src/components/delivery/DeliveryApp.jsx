import React, { useState } from 'react';
import { RiderHomeMap } from './RiderHomeMap';
import { RiderOnboarding } from './RiderOnboarding';
import { IncomingDeliveryOverlay } from './IncomingDeliveryOverlay';
import { PickupNavigation } from './PickupNavigation';
import { DeliveryNavigation } from './DeliveryNavigation';
import { DoubleOrderFeature } from './DoubleOrderFeature';
import { RiderWalletHistory } from './RiderWalletHistory';
import { RiderProfile } from './RiderProfile';
import { useDemo } from '../../context/DemoContext';
import { Map, Wallet, History, User, Zap } from 'lucide-react';

export const DeliveryApp = ({ isMobileFrame }) => {
  const [screen, setScreen] = useState('home'); // 'onboarding' | 'home' | 'pickup' | 'delivery' | 'double' | 'wallet' | 'profile'
  const { activeOrder } = useDemo();

  const renderScreen = () => {
    switch (screen) {
      case 'onboarding':
        return <RiderOnboarding onApproved={() => setScreen('home')} />;
      case 'home':
        return <RiderHomeMap onStartPickup={() => setScreen('pickup')} onOpenDouble={() => setScreen('double')} />;
      case 'pickup':
        return <PickupNavigation onArrived={() => setScreen('delivery')} />;
      case 'delivery':
        return <DeliveryNavigation onDelivered={() => setScreen('home')} />;
      case 'double':
        return <DoubleOrderFeature onBack={() => setScreen('home')} />;
      case 'wallet':
        return <RiderWalletHistory />;
      case 'profile':
        return <RiderProfile />;
      default:
        return <RiderHomeMap onStartPickup={() => setScreen('pickup')} onOpenDouble={() => setScreen('double')} />;
    }
  };

  const showBottomNav = screen !== 'onboarding';

  return (
    <div className={`w-full h-full bg-[#1A1A2E] text-white flex flex-col relative overflow-hidden font-sans ${isMobileFrame ? 'mobile-frame-wrapper' : 'min-h-[85vh] shadow-xl rounded-2xl border border-slate-800'}`}>
      
      {/* Screen Content */}
      <div className="flex-1 overflow-y-auto pb-16 relative">
        {renderScreen()}
      </div>

      {/* Full-Screen Incoming Delivery Overlay when Shopkeeper marks READY */}
      {activeOrder && activeOrder.status === 'READY' && screen === 'home' && (
        <IncomingDeliveryOverlay onAccept={() => setScreen('pickup')} />
      )}

      {/* Rider Bottom Navigation Bar */}
      {showBottomNav && (
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#0F0F1D] text-white px-4 flex items-center justify-around z-40 border-t border-white/10 shadow-2xl">
          <button
            onClick={() => setScreen('home')}
            className={`flex flex-col items-center gap-1 transition-all ${
              screen === 'home' || screen === 'pickup' || screen === 'delivery' ? 'text-amber font-extrabold scale-105' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Map className="w-5 h-5" />
            <span className="text-[10px]">Route Map</span>
          </button>

          <button
            onClick={() => setScreen('double')}
            className={`flex flex-col items-center gap-1 transition-all ${
              screen === 'double' ? 'text-accent font-extrabold scale-105 animate-pulse' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-5 h-5 text-accent" />
            <span className="text-[10px]">Double Order</span>
          </button>

          <button
            onClick={() => setScreen('wallet')}
            className={`flex flex-col items-center gap-1 transition-all ${
              screen === 'wallet' ? 'text-amber font-extrabold scale-105' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Wallet className="w-5 h-5" />
            <span className="text-[10px]">Wallet (₹540)</span>
          </button>

          <button
            onClick={() => setScreen('profile')}
            className={`flex flex-col items-center gap-1 transition-all ${
              screen === 'profile' ? 'text-amber font-extrabold scale-105' : 'text-slate-400 hover:text-white'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px]">Rider Profile</span>
          </button>
        </div>
      )}
    </div>
  );
};
