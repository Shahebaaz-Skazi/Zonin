import React, { useState } from 'react';
import { ArrowLeft, Trash2, Plus, Minus, Clock, ShieldCheck, CreditCard, DollarSign, Smartphone, Check, Store } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

export const CartScreen = ({ onBack, onOrderPlaced }) => {
  const { cart, selectedShop, removeFromCart, addToCart, deleteFromCart, getCartTotal, deliverySlot, setDeliverySlot, paymentMethod, setPaymentMethod, placeOrder } = useDemo();
  const [instructions, setInstructions] = useState('');

  const shop = selectedShop || { name: 'Ganesh Kirana & Provision Stores', phase: 'B1-A4' };
  const subtotal = getCartTotal();
  const deliveryFee = 0; // ₹0 First Order free
  const gst = Math.round(subtotal * 0.05); // 5% GST
  const grandTotal = subtotal + deliveryFee + gst;

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    placeOrder();
    onOrderPlaced();
  };

  const slots = [
    { id: 'ASAP', label: 'ASAP (20-30 min)', avail: 'Available' },
    { id: 'Afternoon', label: 'Afternoon (2-4 PM)', avail: 'Available' },
    { id: 'Evening', label: 'Evening (6-8 PM)', avail: 'Available' },
    { id: 'Night', label: 'Night (8-10 PM)', avail: 'Available' },
  ];

  return (
    <div className="w-full min-h-full bg-[#F7F8FC] pb-24">
      {/* Top Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-4 py-3 border-b flex items-center justify-between shadow-sm">
        <button onClick={onBack} className="p-1 text-slate-700 hover:text-navy">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-extrabold text-navy text-sm">Your Cart ({cart.length})</span>
        <div className="w-6" />
      </div>

      <div className="p-4 space-y-4">
        {/* Shop Info Mini Card */}
        <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-black text-navy">{shop.name}</div>
            <div className="text-[10px] text-slate-500">Delivering to Kalewadi (B1-A4)</div>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="text-xs font-black text-navy uppercase tracking-wider mb-2">Order Items</div>

          {cart.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              Your cart is empty. Add items from kirana stores!
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover border" />
                  <div>
                    <div className="text-xs font-bold text-navy max-w-[140px] truncate">{item.name}</div>
                    <div className="text-[10px] text-slate-400">{item.variant}</div>
                    <div className="text-xs font-black text-navy mt-0.5">₹{item.price * item.quantity}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center bg-slate-100 rounded-lg p-1 gap-2 border text-xs font-bold">
                    <button onClick={() => removeFromCart(item.id)} className="p-0.5 hover:text-accent">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => addToCart(item)} className="p-0.5 hover:text-accent">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button onClick={() => deleteFromCart(item.id)} className="text-slate-400 hover:text-rose-500 p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Delivery Time Slot Selector */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-black text-navy uppercase tracking-wider mb-3">
            <Clock className="w-4 h-4 text-accent" />
            <span>When do you want delivery?</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {slots.map((s) => (
              <button
                key={s.id}
                onClick={() => setDeliverySlot(s.id)}
                className={`p-2.5 rounded-xl border text-left transition ${
                  deliverySlot === s.id
                    ? 'bg-accent text-white border-accent shadow-glow-accent'
                    : 'bg-slate-50 text-navy border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="text-xs font-bold">{s.label}</div>
                <div className={`text-[9px] ${deliverySlot === s.id ? 'text-slate-100' : 'text-mint-dark font-semibold'}`}>
                  {s.avail}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Delivery Instructions */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <label className="text-xs font-black text-navy uppercase tracking-wider mb-2 block">
            Delivery Instructions (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Leave at door, call when arrived..."
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-navy focus:outline-none focus:border-navy"
          />
        </div>

        {/* Payment Method Selector */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs font-black text-navy uppercase tracking-wider mb-3">Payment Method</div>

          <div className="space-y-2">
            {[
              { id: 'COD', label: 'Cash on Delivery (COD)', desc: 'Pay cash to rider upon arrival', icon: <DollarSign className="w-4 h-4 text-mint" /> },
              { id: 'UPI', label: 'UPI / PhonePe / GPay', desc: 'Instant UPI payment', icon: <Smartphone className="w-4 h-4 text-accent" /> },
              { id: 'CARD', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay', icon: <CreditCard className="w-4 h-4 text-amber" /> }
            ].map((p) => (
              <div
                key={p.id}
                onClick={() => setPaymentMethod(p.id)}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                  paymentMethod === p.id ? 'border-accent bg-accent/5' : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  {p.icon}
                  <div>
                    <div className="text-xs font-bold text-navy">{p.label}</div>
                    <div className="text-[10px] text-slate-500">{p.desc}</div>
                  </div>
                </div>
                {paymentMethod === p.id && <Check className="w-4 h-4 text-accent font-bold" />}
              </div>
            ))}
          </div>
        </div>

        {/* Order Bill Summary */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2 text-xs">
          <div className="text-xs font-black text-navy uppercase tracking-wider mb-2">Order Summary</div>
          <div className="flex justify-between text-slate-600">
            <span>Items Subtotal</span>
            <span className="font-bold text-navy">₹{subtotal}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Delivery Fee</span>
            <span className="font-bold text-mint">₹0 (FIRST ORDER FREE)</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Taxes & GST (5%)</span>
            <span className="font-bold text-navy">₹{gst}</span>
          </div>
          <div className="border-t pt-2 flex justify-between text-sm font-black text-navy">
            <span>Total Payable</span>
            <span className="text-accent text-base">₹{grandTotal}</span>
          </div>
        </div>

        {/* Place Order CTA */}
        <button
          onClick={handlePlaceOrder}
          disabled={cart.length === 0}
          className="w-full py-4 bg-accent hover:bg-accent-hover text-white font-black text-base rounded-cta shadow-glow-accent transition flex items-center justify-center gap-2 uppercase tracking-wider"
        >
          <span>Place Order (₹{grandTotal})</span>
        </button>
      </div>
    </div>
  );
};
