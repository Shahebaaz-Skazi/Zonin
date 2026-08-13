import React from 'react';
import { Wallet, ArrowDownRight, ArrowUpRight, Building2, MapPin, CheckCircle2 } from 'lucide-react';
import { MOCK_RIDER_PROFILE } from '../../data/mockData';

export const RiderWalletHistory = () => {
  return (
    <div className="w-full min-h-full bg-[#1A1A2E] text-white p-4 space-y-4 pb-24 overflow-y-auto">
      <div>
        <h1 className="text-xl font-black">Rider Wallet & Payouts</h1>
        <p className="text-xs text-slate-400">Track delivery earnings & cash on delivery (COD) deposits</p>
      </div>

      {/* Balance Card */}
      <div className="bg-gradient-to-r from-navy via-slate-900 to-[#1F1F3D] p-5 rounded-2xl border border-white/10 shadow-xl space-y-3">
        <div className="flex justify-between items-center text-xs text-slate-400">
          <span>Available Wallet Balance</span>
          <span className="text-[10px] bg-mint/20 text-mint font-bold px-2 py-0.5 rounded">NEXT PAYOUT: TUE</span>
        </div>

        <div className="text-3xl font-black text-mint tracking-tight">₹{MOCK_RIDER_PROFILE.earningsToday}</div>

        <div className="flex gap-2 pt-1">
          <button className="flex-1 py-2.5 bg-mint text-navy font-black text-xs rounded-xl shadow-glow-mint hover:bg-mint-dark transition">
            Withdraw to Bank
          </button>
          <button className="flex-1 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl border border-white/10">
            View Bank Details
          </button>
        </div>
      </div>

      {/* COD Collected Box */}
      <div className="bg-amber/10 border border-amber/30 p-4 rounded-2xl flex items-center justify-between text-amber">
        <div>
          <div className="text-[10px] uppercase font-bold text-amber/80">COD Cash Collected Today</div>
          <div className="text-xl font-black font-mono">₹673</div>
          <div className="text-[9px] text-slate-400">Deposit at nearest ZONIN point before 10 PM</div>
        </div>

        <button className="px-3 py-2 bg-amber text-navy font-black text-xs rounded-xl shadow flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5" /> Deposit Points
        </button>
      </div>

      {/* Recent Earnings History */}
      <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2">
        <div className="text-xs font-black text-slate-300 uppercase tracking-wider mb-2">Recent Transactions</div>

        {[
          { type: 'Delivery Payout', order: '#ZN-849201', time: '19:42', amount: '+₹40', isCredit: true },
          { type: 'Double Order Bonus', order: '#ZN-849202', time: '18:15', amount: '+₹32', isCredit: true },
          { type: 'COD Cash Collected', order: '#ZN-849201', time: '19:42', amount: '₹673 Cash', isCredit: false },
          { type: 'Weekly Incentive', order: 'Streak Bonus', time: 'Yesterday', amount: '+₹150', isCredit: true },
        ].map((tx, idx) => (
          <div key={idx} className="flex items-center justify-between text-xs py-2 border-b border-white/5 last:border-0">
            <div>
              <div className="font-bold text-white">{tx.type}</div>
              <div className="text-[10px] text-slate-400">{tx.order} • {tx.time}</div>
            </div>

            <div className={`font-mono font-black ${tx.isCredit ? 'text-mint' : 'text-amber'}`}>
              {tx.amount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
