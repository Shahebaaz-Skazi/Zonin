import React, { useState } from 'react';
import { Navigation, Phone, CheckCircle2, Store, Check, ArrowRight } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

export const PickupNavigation = ({ onArrived }) => {
  const { activeOrder, confirmPickup } = useDemo();
  const [hasArrived, setHasArrived] = useState(false);
  const [checkedItems, setCheckedItems] = useState([]);

  if (!activeOrder) return null;

  const toggleCheck = (itemId) => {
    if (checkedItems.includes(itemId)) {
      setCheckedItems(checkedItems.filter((i) => i !== itemId));
    } else {
      setCheckedItems([...checkedItems, itemId]);
    }
  };

  const handleConfirmPickup = () => {
    confirmPickup();
    onArrived();
  };

  return (
    <div className="w-full h-full min-h-[600px] bg-[#1A1A2E] text-white flex flex-col justify-between relative overflow-hidden">
      
      {/* Turn-by-Turn Guidance Header */}
      <div className="bg-navy p-3 px-4 border-b border-white/10 z-20 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-2">
          <Navigation className="w-5 h-5 text-mint animate-bounce" />
          <div>
            <div className="text-xs font-black">Turn Left on Kalewadi Main Rd in 150m</div>
            <div className="text-[10px] text-slate-400">Heading to {activeOrder.shop.name}</div>
          </div>
        </div>
        <span className="px-2 py-0.5 bg-mint/20 text-mint text-xs font-mono font-bold rounded">
          4 mins away
        </span>
      </div>

      {/* Map Area */}
      <div className="flex-1 bg-slate-900 relative flex items-center justify-center">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#00B894_1px,transparent_1px)] [background-size:16px_16px]" />
        
        {/* Animated route */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-amber text-navy font-bold flex items-center justify-center shadow-lg animate-bounce">
            🏪
          </div>
          <span className="text-xs font-black bg-navy px-2.5 py-1 rounded-full border border-white/20 mt-1">
            {activeOrder.shop.name}
          </span>
        </div>
      </div>

      {/* Bottom Sheet */}
      <div className="bg-[#0F0F1D] border-t border-white/10 p-4 space-y-3 z-20">
        {!hasArrived ? (
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold">SHOPKEEPER</span>
                <h3 className="text-sm font-black text-white">{activeOrder.shop.name}</h3>
                <p className="text-[11px] text-slate-300">Owner: Suresh Pawar • {activeOrder.shop.locality}</p>
              </div>

              <button className="p-2.5 bg-white/10 hover:bg-white/20 rounded-full text-mint border border-white/10">
                <Phone className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => setHasArrived(true)}
              className="w-full py-3.5 bg-mint text-navy font-black text-xs rounded-xl shadow-glow-mint uppercase tracking-wider transition"
            >
              I'VE ARRIVED AT THE SHOP
            </button>
          </div>
        ) : (
          /* Pickup Checklist */
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-black text-mint uppercase">Verify Bag Checklist</span>
              <span className="text-[10px] text-slate-400 font-mono">
                {checkedItems.length}/{activeOrder.items.length} Checked
              </span>
            </div>

            <div className="space-y-2 max-h-36 overflow-y-auto">
              {activeOrder.items.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer text-xs font-bold transition ${
                    checkedItems.includes(item.id)
                      ? 'bg-mint/20 border-mint text-mint-light line-through'
                      : 'bg-white/5 border-white/10 text-white'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input type="checkbox" checked={checkedItems.includes(item.id)} onChange={() => {}} className="w-4 h-4 text-mint" />
                    <span>{item.name} ({item.quantity}x)</span>
                  </div>
                  <span className="font-mono text-[10px]">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleConfirmPickup}
              disabled={checkedItems.length < activeOrder.items.length}
              className={`w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 ${
                checkedItems.length === activeOrder.items.length
                  ? 'bg-mint text-navy shadow-glow-mint cursor-pointer'
                  : 'bg-slate-700 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>Items Verified — Start Customer Delivery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
