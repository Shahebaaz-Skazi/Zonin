import React, { useState } from 'react';
import { Receipt, Plus, Search, Trash2, CheckCircle2, Share2, Download, QrCode } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { MOCK_SHOP_OWNER } from '../../data/mockData';

export const OfflineBillGenerator = () => {
  const { inventory } = useDemo();
  const [custName, setCustName] = useState('Rahul Deshmukh');
  const [custPhone, setCustPhone] = useState('9890123456');
  const [billItems, setBillItems] = useState([
    { id: 'b-1', name: 'Aashirvaad Shudh Chakki Atta 5kg', price: 280, qty: 1 },
    { id: 'b-2', name: 'MDH Garam Masala 100g', price: 82, qty: 1 }
  ]);
  const [includeGst, setIncludeGst] = useState(true);
  const [showPdf, setShowPdf] = useState(false);
  const [sendingWhatsapp, setSendingWhatsapp] = useState(false);

  const addItemToBill = (invItem) => {
    const existing = billItems.find((i) => i.id === invItem.id);
    if (existing) {
      setBillItems(billItems.map((i) => (i.id === invItem.id ? { ...i, qty: i.qty + 1 } : i)));
    } else {
      setBillItems([...billItems, { id: invItem.id, name: invItem.name, price: invItem.price, qty: 1 }]);
    }
  };

  const removeItem = (id) => {
    setBillItems(billItems.filter((i) => i.id !== id));
  };

  const subtotal = billItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const gst = includeGst ? Math.round(subtotal * 0.05) : 0;
  const grandTotal = subtotal + gst;

  const handleGenerate = () => {
    setShowPdf(true);
  };

  const handleSendWhatsapp = () => {
    setSendingWhatsapp(true);
    setTimeout(() => {
      setSendingWhatsapp(false);
    }, 1500);
  };

  return (
    <div className="w-full min-h-full bg-[#F7F8FC] pb-24 p-4 space-y-4">
      <div>
        <h1 className="text-xl font-black text-navy">Offline POS Bill Generator</h1>
        <p className="text-xs text-slate-500">Bill walk-in customers & send digital WhatsApp invoice with ZONIN QR</p>
      </div>

      {/* Customer Input */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="text-xs font-black text-navy uppercase tracking-wider">Walk-in Customer Details</div>
        
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Customer Name"
            value={custName}
            onChange={(e) => setCustName(e.target.value)}
            className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-navy"
          />
          <input
            type="tel"
            maxLength={10}
            placeholder="Mobile (10 digits)"
            value={custPhone}
            onChange={(e) => setCustPhone(e.target.value.replace(/\D/g, ''))}
            className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-navy"
          />
        </div>
      </div>

      {/* Select Items from Inventory */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="text-xs font-black text-navy uppercase tracking-wider">Add Items to Bill</div>

        <div className="grid grid-cols-2 gap-2 max-h-36 overflow-y-auto">
          {inventory.map((inv) => (
            <button
              key={inv.id}
              onClick={() => addItemToBill(inv)}
              className="p-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-left transition"
            >
              <div className="text-[11px] font-bold text-navy truncate">{inv.name}</div>
              <div className="text-[10px] font-black text-mint-dark">₹{inv.price}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Bill Items List */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="text-xs font-black text-navy uppercase tracking-wider">Bill Summary ({billItems.length} items)</div>

        {billItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between text-xs pb-2 border-b border-slate-100">
            <span className="font-bold text-navy truncate max-w-[160px]">{item.name}</span>
            <div className="flex items-center gap-3">
              <span className="font-mono">{item.qty}x</span>
              <span className="font-mono font-black text-navy">₹{item.price * item.qty}</span>
              <button onClick={() => removeItem(item.id)} className="text-rose-500 hover:text-rose-700">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}

        {/* GST Toggle & Totals */}
        <div className="space-y-1.5 pt-2 text-xs">
          <div className="flex justify-between items-center text-slate-600">
            <span>Subtotal</span>
            <span className="font-bold text-navy">₹{subtotal}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-600">Include GST (5%)</span>
            <button
              onClick={() => setIncludeGst(!includeGst)}
              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                includeGst ? 'bg-mint text-navy font-black' : 'bg-slate-200 text-slate-500'
              }`}
            >
              {includeGst ? 'GST 5% INCLUDED' : 'NO GST'}
            </button>
          </div>

          <div className="flex justify-between items-center text-sm font-black text-navy border-t pt-2">
            <span>Grand Total</span>
            <span className="text-accent text-base">₹{grandTotal}</span>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={billItems.length === 0}
          className="w-full py-3.5 bg-accent hover:bg-accent-hover text-white font-extrabold text-xs rounded-xl shadow-glow-accent uppercase tracking-wider transition"
        >
          Generate Digital Bill PDF
        </button>
      </div>

      {/* PDF Bill Preview Overlay */}
      {showPdf && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl space-y-4 font-sans text-navy relative animate-bounce-spring">
            {/* Header */}
            <div className="text-center border-b pb-3">
              <h2 className="text-lg font-black">{MOCK_SHOP_OWNER.shopName}</h2>
              <p className="text-[10px] text-slate-500">{MOCK_SHOP_OWNER.address}</p>
              <span className="text-[9px] font-mono text-slate-400">GSTIN: {MOCK_SHOP_OWNER.gstin}</span>
            </div>

            {/* Bill Info */}
            <div className="text-xs space-y-1">
              <div className="flex justify-between">
                <span>Customer: <strong>{custName}</strong></span>
                <span>Mobile: <strong>{custPhone}</strong></span>
              </div>
              <div className="text-[10px] text-slate-400">Date: {new Date().toLocaleDateString()}</div>
            </div>

            {/* Items Table */}
            <div className="space-y-1 text-xs border-y py-2">
              {billItems.map((i) => (
                <div key={i.id} className="flex justify-between">
                  <span className="truncate max-w-[180px]">{i.name}</span>
                  <span className="font-mono">{i.qty}x ₹{i.price * i.qty}</span>
                </div>
              ))}
              <div className="flex justify-between font-black text-sm border-t pt-2 text-accent">
                <span>TOTAL PAID</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            {/* ZONIN Branding Footer Marketing Funnel */}
            <div className="bg-navy text-white p-3 rounded-2xl text-center space-y-2">
              <div className="flex items-center justify-center gap-1.5">
                <div className="w-5 h-5 bg-accent rounded text-[10px] font-black flex items-center justify-center">Z</div>
                <span className="text-xs font-black tracking-wider">POWERED BY ZONIN</span>
              </div>
              <p className="text-[9px] text-slate-300">Order directly from {MOCK_SHOP_OWNER.shopName} on ZONIN App!</p>

              {/* QR Code Graphic */}
              <div className="w-20 h-20 bg-white p-1.5 rounded-xl mx-auto flex items-center justify-center">
                <QrCode className="w-full h-full text-navy" />
              </div>
              <span className="text-[8px] text-slate-400 block">Scan to Download ZONIN Customer App</span>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={handleSendWhatsapp}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 shadow"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{sendingWhatsapp ? 'Sending WhatsApp...' : 'Send WhatsApp'}</span>
              </button>
              <button
                onClick={() => setShowPdf(false)}
                className="px-4 py-2.5 bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
