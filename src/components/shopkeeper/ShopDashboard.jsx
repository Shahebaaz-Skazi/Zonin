import React from 'react';
import { 
  Power, 
  ShoppingBag, 
  IndianRupee, 
  Clock, 
  Star, 
  MapPin, 
  CheckCircle2, 
  PackageCheck, 
  AlertCircle, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { MOCK_SHOP_OWNER } from '../../data/mockData';

export const ShopDashboard = ({ onOpenPrep, onOpenRadius }) => {
  const { shopOnline, setShopOnline, activeOrder, togglePackedItem, markOrderReady } = useDemo();

  return (
    <div className="w-full min-h-full bg-[#F7F8FC] pb-20">
      {/* Top Bar */}
      <div className="bg-navy text-white p-4 pt-5 pb-6 shadow-md border-b border-white/10 flex items-center justify-between">
        <div>
          <h1 className="text-base font-black tracking-wide flex items-center gap-1.5">
            {MOCK_SHOP_OWNER.shopName}
          </h1>
          <div className="flex items-center gap-2 mt-0.5">
            <button
              onClick={onOpenRadius}
              className="px-2 py-0.5 bg-white/10 hover:bg-white/20 rounded text-[10px] font-bold text-mint border border-mint/30 flex items-center gap-1"
            >
              <MapPin className="w-3 h-3 text-mint" />
              <span>Phase {MOCK_SHOP_OWNER.phase}</span>
            </button>
            <span className="text-[10px] text-slate-400">Owner: {MOCK_SHOP_OWNER.name}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-amber border border-amber/30">
            4.4★
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4 -mt-3 z-10 relative">
        
        {/* HERO: Prominent Online / Offline Toggle Switch */}
        <div className={`p-5 rounded-2xl border transition-all duration-500 flex items-center justify-between shadow-lg ${
          shopOnline ? 'bg-navy border-mint/50 shadow-glow-mint' : 'bg-slate-200 border-slate-300'
        }`}>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`w-3 h-3 rounded-full ${shopOnline ? 'bg-mint live-green-pulse' : 'bg-slate-400'}`} />
              <h2 className={`text-base font-black uppercase tracking-wider ${shopOnline ? 'text-mint' : 'text-slate-600'}`}>
                {shopOnline ? 'You Are Online' : 'You Are Offline'}
              </h2>
            </div>
            <p className={`text-xs font-medium ${shopOnline ? 'text-slate-300' : 'text-slate-500'}`}>
              {shopOnline ? 'Receiving live grocery orders in Kalewadi (B1-A4)' : 'Turn online to receive customer orders'}
            </p>
          </div>

          {/* 80x44px Switch Toggle */}
          <button
            onClick={() => setShopOnline(!shopOnline)}
            className={`w-20 h-11 rounded-full p-1 transition-all duration-300 relative shadow-inner cursor-pointer ${
              shopOnline ? 'bg-mint' : 'bg-slate-400'
            }`}
          >
            <div className={`w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center transition-all duration-300 ${
              shopOnline ? 'translate-x-9 text-mint font-black' : 'translate-x-0 text-slate-400'
            }`}>
              <Power className="w-5 h-5" />
            </div>
          </button>
        </div>

        {/* Today's Stats Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-mint/10 text-mint-dark flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5 text-mint" />
            </div>
            <div>
              <div className="text-base font-black text-navy">{MOCK_SHOP_OWNER.ordersToday}</div>
              <div className="text-[10px] text-slate-500 font-semibold">Orders Today</div>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
              <IndianRupee className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <div className="text-base font-black text-navy">₹{MOCK_SHOP_OWNER.earningsToday}</div>
              <div className="text-[10px] text-slate-500 font-semibold">Earnings Today</div>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber/20 text-amber-dark flex items-center justify-center font-bold">
              <Clock className="w-5 h-5 text-amber-dark" />
            </div>
            <div>
              <div className="text-base font-black text-navy">{MOCK_SHOP_OWNER.avgPrepTime}</div>
              <div className="text-[10px] text-slate-500 font-semibold">Avg. Prep Time</div>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center font-bold">
              <Star className="w-5 h-5 fill-purple-600 text-purple-600" />
            </div>
            <div>
              <div className="text-base font-black text-navy">{MOCK_SHOP_OWNER.rating}★</div>
              <div className="text-[10px] text-slate-500 font-semibold">Customer Rating</div>
            </div>
          </div>
        </div>

        {/* ACTIVE ORDERS SECTION */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-navy uppercase tracking-wider flex items-center gap-2">
              <span>Active Orders</span>
              {activeOrder && (
                <span className="px-2 py-0.5 bg-mint text-navy text-[10px] font-black rounded-full">
                  1
                </span>
              )}
            </h2>
            <span className="text-[11px] text-slate-400">Max 4 Cap</span>
          </div>

          {/* Active Order Card */}
          {activeOrder && activeOrder.status !== 'DELIVERED' ? (
            <div className="bg-white p-4 rounded-2xl border-2 border-mint shadow-md space-y-3">
              <div className="flex items-center justify-between border-b pb-2">
                <div>
                  <span className="text-xs font-mono font-bold text-slate-400">#{activeOrder.id}</span>
                  <h3 className="text-sm font-black text-navy">{activeOrder.customerName}</h3>
                </div>

                <span className="px-3 py-1 bg-mint/20 text-mint-dark font-extrabold text-xs rounded-full uppercase tracking-wider">
                  {activeOrder.status}
                </span>
              </div>

              {/* Items List Checklist */}
              <div>
                <div className="text-xs font-bold text-slate-700 mb-2">
                  Packing Checklist ({activeOrder.packedItems.length}/{activeOrder.items.length} items packed)
                </div>

                <div className="space-y-2">
                  {activeOrder.items.map((item) => {
                    const isPacked = activeOrder.packedItems.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        onClick={() => togglePackedItem(item.id)}
                        className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                          isPacked ? 'bg-mint/10 border-mint/40 text-slate-500 line-through' : 'bg-slate-50 border-slate-200 text-navy font-bold'
                        }`}
                      >
                        <div className="flex items-center gap-2 text-xs">
                          <input
                            type="checkbox"
                            checked={isPacked}
                            onChange={() => {}}
                            className="w-4 h-4 text-mint rounded"
                          />
                          <span>{item.name} ({item.quantity}x)</span>
                        </div>
                        <span className="text-xs font-mono font-bold">₹{item.price * item.quantity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              {activeOrder.status === 'PREP_PACKING' && (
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
                  <span>MARK ORDER AS READY FOR RIDER</span>
                </button>
              )}

              {activeOrder.status === 'READY' && (
                <div className="p-3 bg-amber/20 border border-amber/40 rounded-xl text-xs font-bold text-amber-dark flex items-center justify-between">
                  <span>Rider Assigned & En Route to Shop</span>
                  <span className="px-2 py-0.5 bg-amber font-black text-navy rounded text-[10px]">PICKUP READY</span>
                </div>
              )}
            </div>
          ) : (
            /* Empty State */
            <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-2">
              <div className="w-16 h-16 bg-mint/10 rounded-full flex items-center justify-center mx-auto text-mint">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-sm font-black text-navy">Waiting for incoming orders...</h3>
              <p className="text-xs text-slate-500">Your shop is online and active in Kalewadi (B1-A4).</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
