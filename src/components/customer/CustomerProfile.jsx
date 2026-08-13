import React, { useState } from 'react';
import { User, MapPin, CreditCard, Bell, Globe, HelpCircle, Star, LogOut, Edit2, Check } from 'lucide-react';
import { MOCK_CUSTOMER_PROFILE } from '../../data/mockData';

export const CustomerProfile = ({ onLogout }) => {
  const [lang, setLang] = useState('English');
  const [notifs, setNotifs] = useState(true);

  return (
    <div className="w-full min-h-full bg-[#F7F8FC] p-4 space-y-4 pb-20">
      {/* Profile Card Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full bg-navy text-white text-xl font-black flex items-center justify-center border-2 border-accent shadow-glow-accent">
            AP
          </div>
          <button className="absolute bottom-0 right-0 p-1 bg-accent text-white rounded-full text-xs shadow">
            <Edit2 className="w-3 h-3" />
          </button>
        </div>

        <div>
          <h2 className="text-base font-black text-navy">{MOCK_CUSTOMER_PROFILE.name}</h2>
          <p className="text-xs text-slate-500">{MOCK_CUSTOMER_PROFILE.phone}</p>
          <span className="inline-block mt-1 px-2 py-0.5 bg-mint/10 text-mint-dark text-[10px] font-bold rounded">
            ZONIN Verified Customer
          </span>
        </div>
      </div>

      {/* Language Selection */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center gap-2 text-xs font-black text-navy uppercase tracking-wider">
          <Globe className="w-4 h-4 text-accent" />
          <span>Language Preference / भाषा चुनें</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {['English', 'मराठी', 'हिंदी'].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`py-2 rounded-xl text-xs font-bold border transition ${
                lang === l ? 'bg-accent text-white border-accent' : 'bg-slate-50 text-navy border-slate-200'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Saved Addresses */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-black text-navy uppercase tracking-wider">
            <MapPin className="w-4 h-4 text-mint" />
            <span>Saved Addresses</span>
          </div>
          <span className="text-[10px] font-bold text-accent cursor-pointer">+ Add New</span>
        </div>

        {MOCK_CUSTOMER_PROFILE.savedAddresses.map((addr) => (
          <div key={addr.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-navy">{addr.label}</span>
              {addr.isDefault && <span className="text-[9px] bg-mint/20 text-mint-dark px-1.5 py-0.2 rounded font-bold">DEFAULT</span>}
            </div>
            <div className="text-slate-600 text-[11px]">{addr.flat}, {addr.building}</div>
            <div className="text-slate-400 text-[10px]">{addr.locality}, {addr.city}</div>
          </div>
        ))}
      </div>

      {/* Notifications Toggle */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Bell className="w-5 h-5 text-amber" />
          <div>
            <div className="text-xs font-bold text-navy">Order WhatsApp & Push Alerts</div>
            <div className="text-[10px] text-slate-500">Live order status & kirana offers</div>
          </div>
        </div>

        <button
          onClick={() => setNotifs(!notifs)}
          className={`w-12 h-6 rounded-full transition-all relative ${notifs ? 'bg-mint' : 'bg-slate-300'}`}
        >
          <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all shadow ${notifs ? 'right-0.5' : 'left-0.5'}`} />
        </button>
      </div>

      {/* Help & Logout */}
      <div className="space-y-2">
        <button className="w-full p-3.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-navy flex items-center justify-between hover:bg-slate-50">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-slate-500" />
            <span>Help & Customer Support</span>
          </div>
          <span className="text-slate-400">→</span>
        </button>

        <button
          onClick={onLogout}
          className="w-full p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs font-bold text-rose-600 flex items-center justify-center gap-2 hover:bg-rose-100 transition"
        >
          <LogOut className="w-4 h-4" />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
};
