import React, { useState } from 'react';
import { Clock, CheckCircle2 } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

export const PrepTimeSelector = ({ onClose }) => {
  const { activeOrder, acceptOrder } = useDemo();
  const [selectedTime, setSelectedTime] = useState(15);

  const itemCount = activeOrder ? activeOrder.items.length : 5;
  const timeOptions = itemCount < 5 ? [10, 15, 20, 30] : [20, 30, 45, 60];

  const handleConfirm = () => {
    acceptOrder(selectedTime);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-end sm:items-center justify-center p-4">
      <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-slate-100 text-slate-900 animate-bounce-spring space-y-4">
        
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-mint/10 text-mint-dark flex items-center justify-center mx-auto mb-2">
            <Clock className="w-6 h-6 text-mint" />
          </div>
          <h2 className="text-lg font-black text-navy">How long to prepare?</h2>
          <p className="text-xs text-slate-500">Select estimated packing time for {itemCount} items</p>
        </div>

        {/* Dynamic Prep Time Pills */}
        <div className="grid grid-cols-2 gap-2.5">
          {timeOptions.map((mins) => (
            <button
              key={mins}
              onClick={() => setSelectedTime(mins)}
              className={`py-3.5 px-4 rounded-2xl border font-black text-sm transition-all ${
                selectedTime === mins
                  ? 'bg-mint text-navy border-mint shadow-glow-mint scale-105 font-black'
                  : 'bg-slate-50 text-navy border-slate-200 hover:bg-slate-100'
              }`}
            >
              {mins} Minutes
            </button>
          ))}
        </div>

        <button
          onClick={handleConfirm}
          className="w-full py-4 bg-navy hover:bg-slate-800 text-white font-extrabold text-xs rounded-cta uppercase tracking-wider shadow transition"
        >
          Confirm Prep Time & Schedule Rider
        </button>
      </div>
    </div>
  );
};
