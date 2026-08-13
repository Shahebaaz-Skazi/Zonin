import React, { useState } from 'react';
import { Clock, Lock, Unlock, Check, X, AlertTriangle } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

export const IncomingOrderOverlay = ({ onAccepted }) => {
  const { activeOrder, shopTimerSeconds, acceptOrder } = useDemo();
  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [declineReason, setDeclineReason] = useState('');

  if (!activeOrder || activeOrder.status !== 'PLACED') return null;

  // 0-10s = Locked grey zone (shopTimerSeconds between 21 and 30)
  // 10-30s = Unlocked green zone (shopTimerSeconds <= 20)
  const isLocked = shopTimerSeconds > 20;
  const unlockCountdown = shopTimerSeconds - 20;

  const handleAccept = () => {
    if (isLocked) return;
    acceptOrder(15);
    onAccepted();
  };

  return (
    <div className="fixed inset-0 z-50 bg-navy/95 backdrop-blur-xl text-white flex flex-col justify-between p-5 animate-bounce-spring overflow-y-auto">
      {/* Header alert */}
      <div className="text-center pt-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 border border-accent/40 rounded-full text-accent font-black text-xs uppercase tracking-widest live-red-pulse mb-2">
          <AlertTriangle className="w-4 h-4 animate-bounce" />
          <span>NEW INCOMING ORDER!</span>
        </div>
        <h1 className="text-2xl font-black tracking-tight text-white">Order #{activeOrder.id}</h1>
        <p className="text-xs text-slate-300">Locality: <strong className="text-mint">{activeOrder.phase} ({activeOrder.address.split(',')[2] || 'Kalewadi'})</strong></p>
      </div>

      {/* Center 30s Countdown Ring */}
      <div className="flex flex-col items-center justify-center my-4">
        <div className="relative w-36 h-36 flex items-center justify-center">
          {/* SVG Timer Ring */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="72"
              cy="72"
              r="60"
              stroke="currentColor"
              strokeWidth="10"
              className="text-slate-800"
              fill="transparent"
            />
            <circle
              cx="72"
              cy="72"
              r="60"
              stroke="currentColor"
              strokeWidth="10"
              className={`transition-all duration-1000 ${
                isLocked ? 'text-slate-500' : shopTimerSeconds < 10 ? 'text-accent' : 'text-mint'
              }`}
              fill="transparent"
              strokeDasharray={377}
              strokeDashoffset={377 - (377 * shopTimerSeconds) / 30}
              strokeLinecap="round"
            />
          </svg>

          {/* Center Seconds Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className={`text-4xl font-black font-mono ${isLocked ? 'text-slate-400' : 'text-white'}`}>
              {shopTimerSeconds}s
            </span>
            <span className="text-[9px] uppercase font-bold text-slate-400">
              {isLocked ? 'Reading Window' : 'Accept Now'}
            </span>
          </div>
        </div>

        {/* Lock / Unlock Banner */}
        {isLocked ? (
          <div className="mt-3 px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-xs text-slate-300 flex items-center gap-1.5 font-bold">
            <Lock className="w-3.5 h-3.5 text-amber" />
            <span>Unlocks in {unlockCountdown}s (Read order carefully)</span>
          </div>
        ) : (
          <div className="mt-3 px-3 py-1 bg-mint/20 border border-mint/40 rounded-full text-xs text-mint font-extrabold flex items-center gap-1.5 animate-pulse">
            <Unlock className="w-3.5 h-3.5 text-mint" />
            <span>UNLOCKED — FIRST SHOP TO ACCEPT WINS!</span>
          </div>
        )}
      </div>

      {/* Complete Order List Preview */}
      <div className="bg-white/10 rounded-2xl p-4 border border-white/10 space-y-2 max-h-48 overflow-y-auto">
        <div className="flex justify-between text-xs font-black text-slate-300 border-b border-white/10 pb-1.5 uppercase">
          <span>Items ({activeOrder.items.length})</span>
          <span>Qty & Total</span>
        </div>

        {activeOrder.items.map((item) => (
          <div key={item.id} className="flex justify-between items-center text-xs py-1">
            <span className="font-bold text-white truncate max-w-[200px]">{item.name}</span>
            <span className="font-mono text-mint font-bold">{item.quantity}x • ₹{item.price * item.quantity}</span>
          </div>
        ))}

        <div className="flex justify-between items-center text-sm font-black text-white pt-2 border-t border-white/10">
          <span>Total Order Value</span>
          <span className="text-accent text-base">₹{activeOrder.totalAmount}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2 pt-2">
        <button
          onClick={handleAccept}
          disabled={isLocked}
          className={`w-full py-4 rounded-cta font-black text-base uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2 ${
            isLocked
              ? 'bg-slate-700 text-slate-400 cursor-not-allowed border border-slate-600'
              : 'bg-mint text-navy hover:bg-mint-dark shadow-glow-mint cursor-pointer animate-pulse'
          }`}
        >
          {isLocked ? (
            <>
              <Lock className="w-5 h-5" />
              <span>Unlocks in {unlockCountdown}s</span>
            </>
          ) : (
            <>
              <Check className="w-6 h-6 stroke-[3]" />
              <span>ACCEPT ORDER NOW</span>
            </>
          )}
        </button>

        {!isLocked && (
          <button
            onClick={() => setShowDeclineModal(true)}
            className="w-full py-2.5 bg-transparent border border-rose-500/50 hover:bg-rose-500/10 text-rose-400 font-bold text-xs rounded-xl transition"
          >
            Decline Order
          </button>
        )}
      </div>
    </div>
  );
};
