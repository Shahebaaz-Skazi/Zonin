import React, { useState } from 'react';
import { ShopDashboard } from './ShopDashboard';
import { ShopOnboarding } from './ShopOnboarding';
import { IncomingOrderOverlay } from './IncomingOrderOverlay';
import { PrepTimeSelector } from './PrepTimeSelector';
import { OrderPackingChecklist } from './OrderPackingChecklist';
import { InventoryManager } from './InventoryManager';
import { OfflineBillGenerator } from './OfflineBillGenerator';
import { ShopAnalytics } from './ShopAnalytics';
import { RadiusSettings } from './RadiusSettings';
import { useDemo } from '../../context/DemoContext';
import { LayoutDashboard, ShoppingBag, Box, Receipt, User, MapPin } from 'lucide-react';

export const ShopkeeperApp = ({ isMobileFrame }) => {
  const [screen, setScreen] = useState('dashboard'); // 'onboarding' | 'dashboard' | 'inventory' | 'billing' | 'analytics' | 'radius'
  const [showPrepSelector, setShowPrepSelector] = useState(false);

  const { activeOrder, isShopTimerRunning } = useDemo();

  const renderScreen = () => {
    switch (screen) {
      case 'onboarding':
        return <ShopOnboarding onApproved={() => setScreen('dashboard')} />;
      case 'dashboard':
        return <ShopDashboard onOpenPrep={() => setShowPrepSelector(true)} onOpenRadius={() => setScreen('radius')} />;
      case 'inventory':
        return <InventoryManager />;
      case 'billing':
        return <OfflineBillGenerator />;
      case 'analytics':
        return <ShopAnalytics />;
      case 'radius':
        return <RadiusSettings onBack={() => setScreen('dashboard')} />;
      default:
        return <ShopDashboard onOpenPrep={() => setShowPrepSelector(true)} />;
    }
  };

  const showBottomNav = screen !== 'onboarding';

  return (
    <div className={`w-full h-full bg-[#F7F8FC] text-slate-900 flex flex-col relative overflow-hidden font-sans ${isMobileFrame ? 'mobile-frame-wrapper' : 'min-h-[85vh] shadow-xl rounded-2xl border border-slate-200'}`}>
      
      {/* Screen Content */}
      <div className="flex-1 overflow-y-auto pb-16 relative">
        {renderScreen()}
      </div>

      {/* Dramatic Full Screen Takeover for 30s Incoming Order Auction */}
      {activeOrder && activeOrder.status === 'PLACED' && (
        <IncomingOrderOverlay onAccepted={() => setShowPrepSelector(true)} />
      )}

      {/* Prep Time Selector Overlay */}
      {showPrepSelector && (
        <PrepTimeSelector onClose={() => setShowPrepSelector(false)} />
      )}

      {/* Shopkeeper Bottom Navigation Bar */}
      {showBottomNav && (
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-navy text-white px-4 flex items-center justify-around z-40 shadow-2xl border-t border-white/10">
          <button
            onClick={() => setScreen('dashboard')}
            className={`flex flex-col items-center gap-1 transition-all ${
              screen === 'dashboard' ? 'text-mint font-extrabold scale-105' : 'text-slate-400 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-[10px]">Dashboard</span>
          </button>

          <button
            onClick={() => setScreen('inventory')}
            className={`flex flex-col items-center gap-1 transition-all ${
              screen === 'inventory' ? 'text-mint font-extrabold scale-105' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Box className="w-5 h-5" />
            <span className="text-[10px]">Stock / Items</span>
          </button>

          <button
            onClick={() => setScreen('billing')}
            className={`flex flex-col items-center gap-1 transition-all ${
              screen === 'billing' ? 'text-mint font-extrabold scale-105' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Receipt className="w-5 h-5" />
            <span className="text-[10px]">Create Bill</span>
          </button>

          <button
            onClick={() => setScreen('analytics')}
            className={`flex flex-col items-center gap-1 transition-all ${
              screen === 'analytics' ? 'text-mint font-extrabold scale-105' : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="text-[10px]">Earnings</span>
          </button>
        </div>
      )}
    </div>
  );
};
