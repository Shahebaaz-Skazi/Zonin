import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Mic, 
  MapPin, 
  Bell, 
  User, 
  Star, 
  Clock, 
  ChevronDown, 
  ArrowRight,
  RotateCcw,
  Sparkles,
  ShoppingBag
} from 'lucide-react';
import { MOCK_SHOPS, CATEGORIES, CATALOG_PRODUCTS } from '../../data/mockData';
import { useDemo } from '../../context/DemoContext';

export const HomeDashboard = ({ onSelectShop, onOpenSearch, onOpenCart }) => {
  const [activeBanner, setActiveBanner] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { cart, addToCart, setSelectedShop } = useDemo();

  const banners = [
    {
      title: "First Order FREE Delivery",
      subtitle: "Order from your local kirana with zero delivery markup",
      bg: "from-navy via-slate-900 to-accent",
      badge: "EXCLUSIVE"
    },
    {
      title: "Order by 7PM, Get Before Dinner",
      subtitle: "Fresh daily stock directly from neighborhood stores",
      bg: "from-emerald-900 via-teal-900 to-mint-dark",
      badge: "FASTER DELIVERY"
    },
    {
      title: "Loose Items Available",
      subtitle: "Buy dal, rice, sugar by exact grams & kilos — just like walk-in",
      bg: "from-amber-900 via-orange-950 to-amber-600",
      badge: "REAL KIRANA"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBanner((prev) => (prev + 1) % banners.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [banners.length]);

  const handleShopClick = (shop) => {
    setSelectedShop(shop);
    onSelectShop();
  };

  return (
    <div className="w-full min-h-full bg-[#F7F8FC] pb-6">
      {/* Top Bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-4 py-3 border-b border-slate-200 flex items-center justify-between shadow-sm">
        {/* Logo & Live dot */}
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center font-black text-white text-xs shadow-glow-accent">
            Z
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-navy text-sm leading-tight flex items-center gap-1">
              ZONIN <span className="w-2 h-2 rounded-full bg-mint animate-ping" />
            </span>
          </div>
        </div>

        {/* Location Pill */}
        <div className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full text-xs font-bold text-navy cursor-pointer transition">
          <MapPin className="w-3.5 h-3.5 text-accent" />
          <span className="truncate max-w-[120px]">Kalewadi, B1-A4</span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </div>

        {/* Icons Right */}
        <div className="flex items-center gap-2">
          <div className="relative cursor-pointer">
            <Bell className="w-5 h-5 text-slate-600 hover:text-navy" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent rounded-full border border-white" />
          </div>
          <div className="w-7 h-7 rounded-full bg-navy text-white text-xs font-bold flex items-center justify-center border border-accent">
            AP
          </div>
        </div>
      </div>

      {/* Main Content Scrollable Area */}
      <div className="p-4 space-y-5">
        
        {/* Search Bar */}
        <div className="relative" onClick={onOpenSearch}>
          <input
            type="text"
            readOnly
            placeholder="Search groceries, brands, items..."
            className="w-full py-3.5 pl-11 pr-10 bg-white border border-slate-200 rounded-2xl text-xs font-semibold text-navy placeholder:text-slate-400 shadow-sm cursor-pointer hover:border-slate-300 transition"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <Mic className="w-4 h-4 text-accent absolute right-4 top-1/2 -translate-y-1/2" />
        </div>

        {/* Auto-scrolling Promo Banner */}
        <div className="relative rounded-2xl overflow-hidden shadow-lg border border-white/20">
          <div className={`p-5 bg-gradient-to-r ${banners[activeBanner].bg} text-white transition-all duration-700 min-h-[120px] flex flex-col justify-between`}>
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 bg-white/20 backdrop-blur rounded text-[9px] font-black tracking-widest text-amber uppercase">
                {banners[activeBanner].badge}
              </span>
              <Sparkles className="w-4 h-4 text-amber opacity-80" />
            </div>

            <div>
              <h3 className="text-base font-black tracking-tight mb-0.5">
                {banners[activeBanner].title}
              </h3>
              <p className="text-[11px] text-slate-200 font-medium leading-tight">
                {banners[activeBanner].subtitle}
              </p>
            </div>

            {/* Dots */}
            <div className="flex items-center gap-1.5 mt-2">
              {banners.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all ${
                    activeBanner === idx ? 'w-4 bg-white' : 'w-1.5 bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Categories Grid (2x4) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-black text-navy uppercase tracking-wider">Categories</h2>
            <span className="text-[11px] font-bold text-accent cursor-pointer hover:underline">Explore All</span>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(isSelected ? null : cat.id)}
                  className={`p-2.5 rounded-2xl flex flex-col items-center justify-center text-center transition-all ${
                    isSelected
                      ? 'bg-accent text-white shadow-glow-accent scale-105'
                      : 'bg-white text-navy border border-slate-200/80 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  <span className="text-2xl mb-1">{cat.icon}</span>
                  <span className={`text-[10px] font-bold leading-tight line-clamp-2 ${isSelected ? 'text-white' : 'text-slate-700'}`}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Nearby Kirana Shops Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-black text-navy uppercase tracking-wider flex items-center gap-1.5">
              Shops Near You <span className="text-xs font-semibold text-slate-400">(B1-A4)</span>
            </h2>
            <span className="text-[11px] font-bold text-accent cursor-pointer hover:underline">See All (4)</span>
          </div>

          {/* Horizontal Scroll Cards */}
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
            {MOCK_SHOPS.map((shop) => (
              <div
                key={shop.id}
                onClick={() => handleShopClick(shop)}
                className="w-64 flex-shrink-0 bg-white rounded-2xl p-3 border border-slate-200/80 shadow-sm hover:shadow-md transition cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-28 rounded-xl overflow-hidden mb-2.5 bg-slate-100">
                    <img src={shop.image} alt={shop.name} className="w-full h-full object-cover" />
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/60 backdrop-blur rounded text-[10px] font-extrabold text-white">
                      {shop.distance}
                    </div>
                    <div className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[9px] font-extrabold ${
                      shop.open ? 'bg-mint text-navy' : 'bg-slate-500 text-white'
                    }`}>
                      {shop.open ? 'OPEN' : 'CLOSED'}
                    </div>
                  </div>

                  <h3 className="text-xs font-black text-navy truncate mb-0.5">{shop.name}</h3>
                  <p className="text-[10px] text-slate-500 mb-2 truncate">{shop.locality}</p>

                  <div className="flex items-center gap-2 text-[11px] mb-3">
                    <span className="flex items-center gap-0.5 px-1.5 py-0.5 bg-amber/20 text-amber-dark font-black rounded">
                      <Star className="w-3 h-3 fill-amber text-amber" />
                      {shop.rating}
                    </span>
                    <span className="text-slate-400">({shop.reviews} reviews)</span>
                  </div>
                </div>

                <button className="w-full py-2 bg-accent hover:bg-accent-hover text-white text-xs font-bold rounded-xl shadow transition flex items-center justify-center gap-1">
                  <span>Order Items</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Reorder Section */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5 text-xs font-black text-navy uppercase tracking-wider">
              <RotateCcw className="w-4 h-4 text-accent" />
              <span>Quick Reorder</span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium">Last order 3 days ago</span>
          </div>

          <div className="space-y-2">
            {CATALOG_PRODUCTS.slice(0, 3).map((prod) => (
              <div key={prod.id} className="flex items-center justify-between bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-lg bg-white p-1 border flex items-center justify-center">
                    <img src={prod.image} alt={prod.name} className="w-full h-full object-cover rounded" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-navy truncate max-w-[150px]">{prod.name}</div>
                    <div className="text-[10px] font-bold text-mint-dark">₹{prod.price} <span className="text-slate-400 line-through font-normal text-[9px]">₹{prod.mrp}</span></div>
                  </div>
                </div>

                <button
                  onClick={() => addToCart(prod)}
                  className="px-3 py-1.5 bg-navy text-white text-[11px] font-bold rounded-lg hover:bg-slate-800 transition"
                >
                  + Add
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
