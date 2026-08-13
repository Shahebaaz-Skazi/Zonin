import React, { useState } from 'react';
import { ShoppingBag, ArrowRight, RotateCcw, Clock, CheckCircle2, ChevronRight } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

export const MyOrders = ({ onTrackOrder, onReorderShop }) => {
  const [tab, setTab] = useState('active'); // 'active' | 'past'
  const { activeOrder } = useDemo();

  const pastOrders = [
    {
      id: 'ZN-729104',
      date: '10 Aug 2026',
      shop: 'Ganesh Kirana & Provision Stores',
      items: 'Aashirvaad Atta 5kg, MDH Garam Masala',
      itemCount: 2,
      total: 362,
      status: 'Delivered'
    },
    {
      id: 'ZN-619042',
      date: '02 Aug 2026',
      shop: 'Saee Oils & Grain Traders',
      items: 'Fortune Oil 1L, Loose Toor Dal 1kg',
      itemCount: 2,
      total: 293,
      status: 'Delivered'
    }
  ];

  return (
    <div className="w-full min-h-full bg-[#F7F8FC] p-4 space-y-4">
      <h1 className="text-xl font-black text-navy">My Orders</h1>

      {/* Tabs */}
      <div className="flex bg-slate-200/80 p-1 rounded-xl text-xs font-bold">
        <button
          onClick={() => setTab('active')}
          className={`flex-1 py-2 rounded-lg transition relative ${
            tab === 'active' ? 'bg-white text-navy shadow' : 'text-slate-600'
          }`}
        >
          <span>Active Order</span>
          {activeOrder && (
            <span className="ml-1 px-1.5 py-0.2 bg-accent text-white text-[9px] font-black rounded-full">
              1
            </span>
          )}
        </button>

        <button
          onClick={() => setTab('past')}
          className={`flex-1 py-2 rounded-lg transition ${
            tab === 'past' ? 'bg-white text-navy shadow' : 'text-slate-600'
          }`}
        >
          Past Orders ({pastOrders.length})
        </button>
      </div>

      {/* Active Tab Content */}
      {tab === 'active' ? (
        activeOrder ? (
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-400">#{activeOrder.id}</span>
              <span className="px-2.5 py-1 bg-accent/10 text-accent font-extrabold text-[10px] rounded-full live-red-pulse">
                {activeOrder.status}
              </span>
            </div>

            <div>
              <h3 className="text-sm font-black text-navy">{activeOrder.shop.name}</h3>
              <p className="text-xs text-slate-500">{activeOrder.items.length} items • ₹{activeOrder.totalAmount}</p>
            </div>

            <button
              onClick={onTrackOrder}
              className="w-full py-2.5 bg-accent text-white text-xs font-bold rounded-xl shadow-glow-accent transition flex items-center justify-center gap-1.5"
            >
              <span>Track Live Delivery</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-3">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-sm font-black text-navy">No Active Orders</h3>
            <p className="text-xs text-slate-500">You don't have any ongoing order right now.</p>
          </div>
        )
      ) : (
        /* Past Orders */
        <div className="space-y-3">
          {pastOrders.map((ord) => (
            <div key={ord.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-mono text-slate-400">#{ord.id}</span>
                <span className="text-[10px] text-slate-500">{ord.date}</span>
              </div>

              <h4 className="text-xs font-bold text-navy">{ord.shop}</h4>
              <p className="text-[11px] text-slate-500 truncate">{ord.items}</p>

              <div className="flex items-center justify-between border-t pt-2 mt-2">
                <span className="text-xs font-black text-navy">₹{ord.total}</span>
                <button
                  onClick={onReorderShop}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-navy text-xs font-bold rounded-lg transition flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3 text-accent" />
                  <span>Reorder</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
