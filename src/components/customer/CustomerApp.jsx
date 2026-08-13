import React, { useState } from 'react';
import { SplashScreen } from './SplashScreen';
import { OnboardingCarousel } from './OnboardingCarousel';
import { PhoneLogin } from './PhoneLogin';
import { OTPVerification } from './OTPVerification';
import { LocationSetup } from './LocationSetup';
import { HomeDashboard } from './HomeDashboard';
import { ShopDetailPage } from './ShopDetailPage';
import { CartScreen } from './CartScreen';
import { OrderPlacedTracker } from './OrderPlacedTracker';
import { MyOrders } from './MyOrders';
import { CustomerProfile } from './CustomerProfile';
import { useDemo } from '../../context/DemoContext';
import { Home, Search, ShoppingBag, User, History } from 'lucide-react';

export const CustomerApp = ({ isMobileFrame }) => {
  // Navigation internal state: 'splash' | 'onboarding' | 'login' | 'otp' | 'location' | 'home' | 'shop' | 'cart' | 'tracker' | 'orders' | 'profile'
  const [screen, setScreen] = useState('home');
  const [userPhone, setUserPhone] = useState('9822145678');
  const { activeOrder, cart } = useDemo();

  const renderScreen = () => {
    switch (screen) {
      case 'splash':
        return <SplashScreen onFinish={() => setScreen('onboarding')} onSkip={() => setScreen('home')} />;
      case 'onboarding':
        return <OnboardingCarousel onComplete={() => setScreen('login')} onSkip={() => setScreen('home')} />;
      case 'login':
        return <PhoneLogin userPhone={userPhone} setUserPhone={setUserPhone} onSendOTP={() => setScreen('otp')} />;
      case 'otp':
        return <OTPVerification phone={userPhone} onVerifySuccess={() => setScreen('location')} onBack={() => setScreen('login')} />;
      case 'location':
        return <LocationSetup onAddressSaved={() => setScreen('home')} />;
      case 'home':
        return <HomeDashboard onSelectShop={() => setScreen('shop')} onOpenSearch={() => setScreen('home')} onOpenCart={() => setScreen('cart')} />;
      case 'shop':
        return <ShopDetailPage onBack={() => setScreen('home')} onProceedCart={() => setScreen('cart')} />;
      case 'cart':
        return <CartScreen onBack={() => setScreen('shop')} onOrderPlaced={() => setScreen('tracker')} />;
      case 'tracker':
        return <OrderPlacedTracker onBackToHome={() => setScreen('home')} />;
      case 'orders':
        return <MyOrders onTrackOrder={() => setScreen('tracker')} onReorderShop={() => setScreen('shop')} />;
      case 'profile':
        return <CustomerProfile onLogout={() => setScreen('splash')} />;
      default:
        return <HomeDashboard onSelectShop={() => setScreen('shop')} onOpenCart={() => setScreen('cart')} />;
    }
  };

  // Hide bottom nav on splash, onboarding, login, otp, tracker
  const showBottomNav = !['splash', 'onboarding', 'login', 'otp', 'location'].includes(screen);

  return (
    <div className={`w-full h-full bg-[#F7F8FC] text-slate-900 flex flex-col relative overflow-hidden font-sans ${isMobileFrame ? 'mobile-frame-wrapper' : 'min-h-[85vh] shadow-xl rounded-2xl border border-slate-200'}`}>
      
      {/* Screen Content */}
      <div className="flex-1 overflow-y-auto pb-16 relative">
        {renderScreen()}
      </div>

      {/* Persistent Customer Bottom Navigation Bar */}
      {showBottomNav && (
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 flex items-center justify-around z-40 shadow-lg">
          <button
            onClick={() => setScreen('home')}
            className={`flex flex-col items-center gap-1 transition-all ${
              screen === 'home' || screen === 'shop' ? 'text-accent font-bold scale-105' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px]">Home</span>
          </button>

          <button
            onClick={() => setScreen('orders')}
            className={`flex flex-col items-center gap-1 relative transition-all ${
              screen === 'orders' ? 'text-accent font-bold scale-105' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <History className="w-5 h-5" />
            <span className="text-[10px]">My Orders</span>
            {activeOrder && activeOrder.status !== 'DELIVERED' && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent rounded-full animate-ping" />
            )}
          </button>

          <button
            onClick={() => setScreen('cart')}
            className={`flex flex-col items-center gap-1 relative transition-all ${
              screen === 'cart' ? 'text-accent font-bold scale-105' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="text-[10px]">Cart</span>
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-2 px-1.5 py-0.5 bg-accent text-white text-[9px] font-black rounded-full shadow">
                {cart.reduce((a, b) => a + b.quantity, 0)}
              </span>
            )}
          </button>

          <button
            onClick={() => setScreen('profile')}
            className={`flex flex-col items-center gap-1 transition-all ${
              screen === 'profile' ? 'text-accent font-bold scale-105' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px]">Profile</span>
          </button>
        </div>
      )}
    </div>
  );
};
