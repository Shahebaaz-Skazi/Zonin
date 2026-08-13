import React, { useState } from 'react';
import { Navigation, Phone, CheckCircle2, DollarSign, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

export const DeliveryNavigation = ({ onDelivered }) => {
  const { activeOrder, completeDelivery } = useDemo();
  const [arrivedAtCust, setArrivedAtCust] = useState(false);
  const [deliveryOtp, setDeliveryOtp] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!activeOrder) return null;

  const handleConfirm = () => {
    completeDelivery();
    setIsSuccess(true);
    setTimeout(() => {
      onDelivered();
    }, 2000);
  };

  return (
    <div className="w-full h-full min-h-[600px] bg-[#1A1A2E] text-white flex flex-col justify-between relative overflow-hidden">
      
      {/* Turn-by-Turn Guidance Header */}
      <div className="bg-navy p-3 px-4 border-b border-white/10 z-20 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-2">
          <Navigation className="w-5 h-5 text-accent animate-bounce" />
          <div>
            <div className="text-xs font-black">Turn Right at Shanti Heights in 100m</div>
            <div className="text-[10px] text-slate-400">Delivering to Arjun P. (Flat 204)</div>
          </div>
        </div>
        <span className="px-2 py-0.5 bg-accent/20 text-accent text-xs font-mono font-bold rounded">
          ETA: 6 mins
        </span>
      </div>

      {/* Map Area */}
      <div className="flex-1 bg-slate-900 relative flex items-center justify-center">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#E94560_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-accent text-white font-bold flex items-center justify-center shadow-glow-accent animate-bounce">
            📍
          </div>
          <span className="text-xs font-black bg-navy px-2.5 py-1 rounded-full border border-white/20 mt-1">
            {activeOrder.customerName} (Flat 204)
          </span>
        </div>
      </div>

      {/* Bottom Sheet */}
      <div className="bg-[#0F0F1D] border-t border-white/10 p-4 space-y-3 z-20">
        {!arrivedAtCust ? (
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold">CUSTOMER</span>
                <h3 className="text-sm font-black text-white">{activeOrder.customerName}</h3>
                <p className="text-[11px] text-slate-300">{activeOrder.address}</p>
              </div>

              <button className="p-2.5 bg-white/10 hover:bg-white/20 rounded-full text-mint border border-white/10">
                <Phone className="w-4 h-4" />
              </button>
            </div>

            {/* COD Prompt Badge */}
            {activeOrder.payment === 'COD' && (
              <div className="p-2.5 bg-amber/20 border border-amber/40 rounded-xl text-amber text-xs font-extrabold flex items-center justify-between mb-3">
                <span>COLLECT CASH ON DELIVERY</span>
                <span className="text-sm font-mono font-black">₹{activeOrder.totalAmount}</span>
              </div>
            )}

            <button
              onClick={() => setArrivedAtCust(true)}
              className="w-full py-3.5 bg-accent hover:bg-accent-hover text-white font-black text-xs rounded-xl shadow-glow-accent uppercase tracking-wider transition"
            >
              I'VE ARRIVED AT CUSTOMER DOORSTEP
            </button>
          </div>
        ) : isSuccess ? (
          /* Success Delivery Overlay */
          <div className="text-center py-4 space-y-2 animate-bounce-spring">
            <div className="w-16 h-16 bg-mint/20 border-2 border-mint rounded-full flex items-center justify-center mx-auto text-mint">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-lg font-black text-white">Delivery Completed!</h2>
            <p className="text-xs text-mint font-bold">+₹40 added to your ZONIN wallet balance 🎉</p>
          </div>
        ) : (
          /* Handover & Cash Collection */
          <div className="space-y-3">
            {activeOrder.payment === 'COD' && (
              <div className="bg-amber p-4 rounded-2xl text-navy text-center space-y-1 shadow-lg">
                <div className="text-[11px] font-black uppercase tracking-wider">COLLECT CASH FROM CUSTOMER</div>
                <div className="text-3xl font-black font-mono">₹{activeOrder.totalAmount}</div>
                <p className="text-[10px] font-bold">Handover grocery bag after receiving cash</p>
              </div>
            )}

            <div>
              <label className="text-[10px] font-bold text-slate-400 block mb-1">Customer Delivery OTP (Demo: 1234)</label>
              <input
                type="text"
                maxLength={4}
                placeholder="1234"
                value={deliveryOtp}
                onChange={(e) => setDeliveryOtp(e.target.value)}
                className="w-full p-2.5 bg-white/10 border border-white/20 rounded-xl text-center text-lg font-mono font-bold text-white focus:outline-none"
              />
            </div>

            <button
              onClick={handleConfirm}
              className="w-full py-3.5 bg-mint hover:bg-mint-dark text-navy font-black text-xs rounded-xl shadow-glow-mint uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-5 h-5 stroke-[3]" />
              <span>CONFIRM DELIVERY & RECIEVE ₹40</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
