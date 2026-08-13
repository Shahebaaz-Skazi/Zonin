import React from 'react';
import { PiggyBank, ShoppingBag, MapPin, AlertCircle } from 'lucide-react';

export const Slide2ProblemCustomer = () => {
  return (
    <div className="w-full min-h-[480px] flex flex-col justify-between p-4 space-y-6">
      {/* Header */}
      <div>
        <span className="px-3 py-1 bg-accent/20 border border-accent/40 rounded-full text-accent font-black text-xs uppercase tracking-widest">
          THE PROBLEM — CUSTOMERS
        </span>
        <h2 className="text-3xl font-black text-white mt-2">
          Quick Commerce Is Solving Convenience — Not Grocery
        </h2>
        <p className="text-xs text-slate-300">
          The ₹3,400 Cr quick commerce market charges hidden markups and locks out real grocery shopping.
        </p>
      </div>

      {/* 3 Problem Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        
        {/* Card 1 */}
        <div className="bg-white/5 p-5 rounded-2xl border border-rose-500/30 hover:border-rose-500/60 transition shadow-lg space-y-3">
          <div className="w-12 h-12 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
            <PiggyBank className="w-6 h-6" />
          </div>
          <h3 className="text-base font-black text-white">The Price Trap</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Blinkit & Zepto charge <strong>40-80% premiums</strong> over local kirana prices.
          </p>
          <div className="p-2.5 bg-rose-500/10 border border-rose-500/30 rounded-xl text-xs text-rose-300 font-mono font-bold">
            Aashirvaad Atta 5kg: ₹280 at Kirana vs ₹320+ on q-commerce (+₹40 markup)
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white/5 p-5 rounded-2xl border border-amber/30 hover:border-amber/60 transition shadow-lg space-y-3">
          <div className="w-12 h-12 rounded-xl bg-amber/20 text-amber flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h3 className="text-base font-black text-white">The Top-Up Trap</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Quick commerce sells packaged FMCG snacks — not real full monthly grocery stock.
          </p>
          <div className="p-2.5 bg-amber/10 border border-amber/30 rounded-xl text-xs text-amber font-mono font-bold">
            No loose items by gram/kg. No regional brands. No 15kg rice bags.
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white/5 p-5 rounded-2xl border border-cyan-500/30 hover:border-cyan-500/60 transition shadow-lg space-y-3">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="text-base font-black text-white">The Access Gap</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Migrated students & young couples can't easily find or trust neighborhood kiranas.
          </p>
          <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-xs text-cyan-300 font-mono font-bold">
            Pune has 3.8 Lakh college students & IT pros without local kirana contacts.
          </div>
        </div>

      </div>

      {/* Bottom Summary Callout */}
      <div className="p-3 bg-accent/20 border border-accent/40 rounded-2xl text-center text-xs font-black text-accent tracking-wide uppercase">
        Result: Households spend ₹3,000+ extra per month for basic daily food staples.
      </div>
    </div>
  );
};
