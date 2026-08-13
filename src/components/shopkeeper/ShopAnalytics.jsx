import React, { useState } from 'react';
import { TrendingUp, Award, BarChart3, Star, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { MOCK_SHOP_OWNER } from '../../data/mockData';

export const ShopAnalytics = () => {
  const [period, setPeriod] = useState('weekly');

  const chartData = [
    { day: 'Mon', revenue: 3200 },
    { day: 'Tue', revenue: 4100 },
    { day: 'Wed', revenue: 2800 },
    { day: 'Thu', revenue: 4900 },
    { day: 'Fri', revenue: 5600 },
    { day: 'Sat', revenue: 6400 },
    { day: 'Sun', revenue: 7200 }
  ];

  return (
    <div className="w-full min-h-full bg-[#F7F8FC] pb-24 p-4 space-y-4">
      <div>
        <h1 className="text-xl font-black text-navy">Earnings & Analytics</h1>
        <p className="text-xs text-slate-500">Track kirana sales, top products, and ZONIN phase ranking</p>
      </div>

      {/* Period Filter */}
      <div className="flex bg-slate-200 p-1 rounded-xl text-xs font-bold">
        {['daily', 'weekly', 'monthly'].map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`flex-1 py-1.5 rounded-lg uppercase tracking-wider transition ${
              period === p ? 'bg-white text-navy shadow' : 'text-slate-600'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Phase Rank Achievement Badge */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 p-4 rounded-2xl text-white shadow-lg flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white flex-shrink-0">
          <Award className="w-7 h-7" />
        </div>
        <div>
          <h3 className="text-xs font-black uppercase tracking-wider">Top 20% Merchant Badge</h3>
          <p className="text-[11px] text-amber-100 font-medium leading-tight">
            You are ranked #4 among 54 kirana stores in Kalewadi Phase (B1-A4) this week!
          </p>
        </div>
      </div>

      {/* Revenue Bar Graph Chart */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-black text-navy uppercase tracking-wider">
            <BarChart3 className="w-4 h-4 text-mint" />
            <span>Weekly Revenue Breakdown</span>
          </div>
          <span className="text-xs font-black text-mint-dark flex items-center gap-0.5">
            +18% <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Bar Graph Visualizer */}
        <div className="h-36 flex items-end justify-between gap-2 pt-6 pb-2 border-b">
          {chartData.map((item, idx) => {
            const heightPercent = (item.revenue / 7200) * 100;
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                <span className="text-[9px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition">
                  ₹{item.revenue}
                </span>
                <div
                  className="w-full bg-mint rounded-t-lg transition-all duration-500 hover:bg-mint-dark"
                  style={{ height: `${heightPercent}%` }}
                />
                <span className="text-[10px] font-bold text-slate-600">{item.day}</span>
              </div>
            );
          })}
        </div>

        <div className="flex justify-between text-xs text-slate-500 font-bold pt-1">
          <span>Weekly Revenue: <strong className="text-navy">₹34,200</strong></span>
          <span>Avg Order Value: <strong className="text-navy">₹488</strong></span>
        </div>
      </div>

      {/* Top Selling Items */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2">
        <div className="text-xs font-black text-navy uppercase tracking-wider mb-2">Top Selling Kirana Items</div>

        {[
          { name: 'Aashirvaad Shudh Chakki Atta 5kg', sales: '42 units', rev: '₹11,760' },
          { name: 'MDH Garam Masala 100g', sales: '38 units', rev: '₹3,116' },
          { name: 'Fortune Sunlite Oil 1L', sales: '29 units', rev: '₹3,915' },
          { name: 'Tata Sampann Toor Dal 1kg', sales: '24 units', rev: '₹3,792' }
        ].map((item, idx) => (
          <div key={idx} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 last:border-0">
            <span className="font-bold text-navy truncate max-w-[170px]">{idx + 1}. {item.name}</span>
            <div className="text-right">
              <div className="font-black text-navy">{item.rev}</div>
              <div className="text-[9px] text-slate-400">{item.sales}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
