import React from 'react';
import { PackageCheck, Check, AlertCircle } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

export const OrderPackingChecklist = () => {
  const { activeOrder, togglePackedItem, markOrderReady } = useDemo();

  if (!activeOrder) return null;

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
      <div className="flex items-center justify-between border-b pb-2">
        <span className="text-xs font-black text-navy uppercase tracking-wider">Item Packing Checklist</span>
        <span className="text-[10px] text-slate-500 font-mono">
          {activeOrder.packedItems.length}/{activeOrder.items.length} Packed
        </span>
      </div>

      <div className="space-y-2">
        {activeOrder.items.map((item) => {
          const isPacked = activeOrder.packedItems.includes(item.id);
          return (
            <div
              key={item.id}
              onClick={() => togglePackedItem(item.id)}
              className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition text-xs ${
                isPacked ? 'bg-mint/10 border-mint/40 text-slate-500 line-through' : 'bg-slate-50 border-slate-200 text-navy font-bold'
              }`}
            >
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={isPacked} onChange={() => {}} className="w-4 h-4 text-mint rounded" />
                <span>{item.name} ({item.quantity}x)</span>
              </div>
              <span className="font-mono text-[10px]">₹{item.price * item.quantity}</span>
            </div>
          );
        })}
      </div>

      <button
        onClick={markOrderReady}
        disabled={activeOrder.packedItems.length < activeOrder.items.length}
        className={`w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-wider transition shadow flex items-center justify-center gap-2 ${
          activeOrder.packedItems.length === activeOrder.items.length
            ? 'bg-mint text-navy shadow-glow-mint hover:bg-mint-dark cursor-pointer'
            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
        }`}
      >
        <PackageCheck className="w-4 h-4" />
        <span>MARK ORDER READY FOR RIDER</span>
      </button>
    </div>
  );
};
