import React, { useState } from 'react';
import { ArrowLeft, Star, MapPin, Clock, Info, ShoppingBag, Plus, Minus, Check, ChevronRight } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { CATALOG_PRODUCTS, CATEGORIES } from '../../data/mockData';

export const ShopDetailPage = ({ onBack, onProceedCart }) => {
  const { selectedShop, cart, addToCart, removeFromCart, getCartTotal } = useDemo();
  const [activeTab, setActiveTab] = useState('items'); // 'items' | 'info'
  const [selectedCat, setSelectedCat] = useState('cat-1');

  const shop = selectedShop || {
    name: 'Ganesh Kirana & Provision Stores',
    owner: 'Suresh Pawar',
    phase: 'B1-A4',
    locality: 'Kalewadi Main Chowk',
    rating: 4.4,
    reviews: 184,
    distance: '0.4 km',
    open: true,
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&auto=format&fit=crop&q=60'
  };

  const cartCount = cart.reduce((a, b) => a + b.quantity, 0);

  return (
    <div className="w-full min-h-full bg-[#F7F8FC] pb-24 relative">
      {/* Header Bar */}
      <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-md px-4 py-3 border-b flex items-center justify-between shadow-sm">
        <button onClick={onBack} className="p-1 text-slate-700 hover:text-navy">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-extrabold text-navy text-xs truncate max-w-[180px]">{shop.name}</span>
        <div className="w-6" />
      </div>

      {/* Hero Banner */}
      <div className="relative h-44 bg-slate-900 overflow-hidden">
        <img src={shop.image} alt={shop.name} className="w-full h-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 bg-mint text-navy font-black text-[9px] rounded">
              OPEN NOW
            </span>
            <span className="px-2 py-0.5 bg-white/20 backdrop-blur text-slate-200 font-bold text-[9px] rounded">
              Phase {shop.phase}
            </span>
          </div>

          <h1 className="text-lg font-black tracking-tight leading-tight">{shop.name}</h1>
          <p className="text-[11px] text-slate-300 flex items-center gap-2 mt-0.5">
            <span className="flex items-center gap-0.5 text-amber font-bold">
              <Star className="w-3 h-3 fill-amber" /> {shop.rating}
            </span>
            <span>•</span>
            <span>{shop.locality}</span>
            <span>•</span>
            <span>{shop.distance}</span>
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b px-4 flex gap-6 text-xs font-extrabold">
        <button
          onClick={() => setActiveTab('items')}
          className={`py-3 border-b-2 transition ${
            activeTab === 'items' ? 'border-accent text-accent' : 'border-transparent text-slate-500'
          }`}
        >
          Catalog Items
        </button>
        <button
          onClick={() => setActiveTab('info')}
          className={`py-3 border-b-2 transition ${
            activeTab === 'info' ? 'border-accent text-accent' : 'border-transparent text-slate-500'
          }`}
        >
          Shop Info & License
        </button>
      </div>

      {/* Main Split Layout: Sidebar Categories + Products Grid */}
      {activeTab === 'items' ? (
        <div className="flex h-[calc(100vh-290px)] min-h-[400px]">
          {/* Left Category Sidebar */}
          <div className="w-24 bg-slate-100 border-r border-slate-200/80 overflow-y-auto py-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`w-full p-2.5 text-center flex flex-col items-center gap-1 border-b border-slate-200/50 transition ${
                  selectedCat === cat.id ? 'bg-white text-accent font-extrabold border-l-4 border-l-accent' : 'text-slate-600 hover:bg-slate-200/60'
                }`}
              >
                <span className="text-xl">{cat.icon}</span>
                <span className="text-[9px] font-bold leading-tight">{cat.name.split('&')[0]}</span>
              </button>
            ))}
          </div>

          {/* Right Product Grid */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            <div className="text-xs font-black text-navy uppercase tracking-wider mb-2">
              {CATEGORIES.find((c) => c.id === selectedCat)?.name || 'Products'}
            </div>

            {CATALOG_PRODUCTS.map((product) => {
              const inCart = cart.find((i) => i.id === product.id);
              const qty = inCart ? inCart.quantity : 0;

              return (
                <div key={product.id} className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-sm flex gap-3">
                  <div className="w-20 h-20 bg-slate-50 rounded-xl border p-1 flex-shrink-0 flex items-center justify-center relative">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-lg" />
                    {product.discount && (
                      <span className="absolute -top-1 -left-1 px-1.5 py-0.5 bg-accent text-white text-[8px] font-black rounded">
                        {product.discount}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-navy leading-tight mb-1">{product.name}</h4>
                      <p className="text-[10px] text-slate-400 font-medium mb-1">{product.variant}</p>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-sm font-black text-navy">₹{product.price}</span>
                        <span className="text-[10px] text-slate-400 line-through">₹{product.mrp}</span>
                      </div>
                    </div>

                    {/* Stepper or Add button */}
                    <div className="flex justify-end mt-2">
                      {qty === 0 ? (
                        <button
                          onClick={() => addToCart(product)}
                          className="px-4 py-1.5 bg-white border-2 border-accent text-accent hover:bg-accent hover:text-white font-extrabold text-xs rounded-lg shadow-sm transition flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>ADD</span>
                        </button>
                      ) : (
                        <div className="flex items-center bg-accent text-white rounded-lg px-2 py-1 gap-3 font-bold text-xs shadow-glow-accent">
                          <button onClick={() => removeFromCart(product.id)} className="p-0.5 hover:opacity-80">
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span>{qty}</span>
                          <button onClick={() => addToCart(product)} className="p-0.5 hover:opacity-80">
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Info Tab */
        <div className="p-5 space-y-4 text-xs">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
            <h3 className="font-black text-navy text-sm">Shop Information</h3>
            <p className="text-slate-600"><strong>Owner:</strong> {shop.owner}</p>
            <p className="text-slate-600"><strong>Address:</strong> {shop.locality}, Kalewadi, PCMC Pune - 411017</p>
            <p className="text-slate-600"><strong>Zonin Phase:</strong> {shop.phase}</p>
            <p className="text-slate-600"><strong>FSSAI License:</strong> 22724019000452</p>
            <p className="text-slate-600"><strong>GSTIN:</strong> 27AABCU9603R1ZM</p>
          </div>

          <div className="bg-mint/10 p-4 rounded-2xl border border-mint/30 text-mint-dark">
            <h4 className="font-bold mb-1 flex items-center gap-1.5">
              <Check className="w-4 h-4 text-mint" /> Verified ZONIN Partner Store
            </h4>
            <p className="text-[11px]">This store guarantees authentic kirana retail prices with no markup on loose items.</p>
          </div>
        </div>
      )}

      {/* Sticky Bottom Cart Bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-16 left-0 right-0 max-w-[430px] mx-auto px-4 z-40">
          <button
            onClick={onProceedCart}
            className="w-full py-3.5 px-4 bg-accent hover:bg-accent-hover text-white rounded-2xl shadow-glow-accent flex items-center justify-between font-extrabold transition-all"
          >
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center text-xs">
                {cartCount}
              </div>
              <div className="text-left">
                <div className="text-xs">{cartCount} {cartCount === 1 ? 'item' : 'items'} in Cart</div>
                <div className="text-[10px] text-white/80 font-normal">From {shop.name}</div>
              </div>
            </div>

            <div className="flex items-center gap-1 text-sm">
              <span>Proceed to Cart (₹{getCartTotal()})</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      )}
    </div>
  );
};
