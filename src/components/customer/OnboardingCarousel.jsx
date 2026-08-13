import React, { useState } from 'react';
import { Bike, ShoppingBag, Store, ArrowRight, CheckCircle2 } from 'lucide-react';

export const OnboardingCarousel = ({ onComplete, onSkip }) => {
  const [slide, setSlide] = useState(0);

  const slides = [
    {
      title: "Your Local Kirana, Delivered",
      subtext: "Get fresh groceries from trusted neighborhood shops — not central warehouses.",
      icon: <Bike className="w-16 h-16 text-accent animate-bounce" />,
      graphic: (
        <div className="w-48 h-48 bg-accent/10 rounded-full flex items-center justify-center relative overflow-hidden border border-accent/20">
          <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent animate-pulse" />
          <Bike className="w-24 h-24 text-accent animate-float" />
          <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur px-3 py-1.5 rounded-lg text-[11px] font-bold text-navy shadow flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-mint animate-ping" />
            2km Delivery Radius
          </div>
        </div>
      )
    },
    {
      title: "Weekly. Monthly. Planned.",
      subtext: "Order your full grocery stock without leaving home. No rush delivery markup.",
      icon: <ShoppingBag className="w-16 h-16 text-mint animate-pulse" />,
      graphic: (
        <div className="w-48 h-48 bg-mint/10 rounded-full flex items-center justify-center relative border border-mint/20">
          <div className="flex flex-col gap-2 bg-white p-4 rounded-xl shadow-lg border border-slate-100 text-xs w-40">
            <div className="flex items-center gap-2 text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-mint" />
              <span>Aashirvaad Atta 5kg</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-mint" />
              <span>Tata Toor Dal 1kg</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-mint" />
              <span>MDH Garam Masala</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Real Shops. Real Prices.",
      subtext: "Buy loose items, local brands, and regional favorites — exactly like your kirana.",
      icon: <Store className="w-16 h-16 text-amber animate-bounce" />,
      graphic: (
        <div className="w-52 h-48 flex items-center justify-center gap-3">
          <div className="flex-1 h-36 bg-gradient-to-br from-navy to-slate-800 text-white rounded-xl p-3 shadow-lg border border-white/10 flex flex-col items-center justify-center text-center">
            <Store className="w-8 h-8 text-mint mb-1" />
            <span className="text-[10px] font-bold">Ganesh Kirana</span>
            <span className="text-[9px] text-slate-400">Kalewadi</span>
          </div>
          <div className="flex-1 h-36 bg-gradient-to-br from-navy to-slate-800 text-white rounded-xl p-3 shadow-lg border border-white/10 flex flex-col items-center justify-center text-center">
            <Store className="w-8 h-8 text-amber mb-1" />
            <span className="text-[10px] font-bold">Saee Traders</span>
            <span className="text-[9px] text-slate-400">Rahatani</span>
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    if (slide < slides.length - 1) {
      setSlide(slide + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="w-full h-full min-h-[600px] bg-[#F7F8FC] flex flex-col justify-between p-6 relative">
      {/* Header Skip */}
      <div className="flex justify-end z-10">
        <button
          onClick={onSkip}
          className="text-xs font-semibold text-slate-500 hover:text-navy px-3 py-1 rounded-full bg-slate-200/60 transition"
        >
          Skip
        </button>
      </div>

      {/* Slide Content */}
      <div className="flex-1 flex flex-col items-center justify-center text-center my-auto transition-all duration-300">
        <div className="mb-8">{slides[slide].graphic}</div>
        <h2 className="text-2xl font-black text-navy mb-3 px-4">
          {slides[slide].title}
        </h2>
        <p className="text-sm text-slate-600 px-6 max-w-xs leading-relaxed">
          {slides[slide].subtext}
        </p>
      </div>

      {/* Footer controls: Dots & Next/Get Started Button */}
      <div className="flex flex-col gap-6 pt-4">
        {/* Dots Pagination */}
        <div className="flex items-center justify-center gap-2">
          {slides.map((_, idx) => (
            <div
              key={idx}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                slide === idx ? 'w-7 bg-accent' : 'w-2.5 bg-slate-300'
              }`}
            />
          ))}
        </div>

        {/* CTA Button */}
        {slide === slides.length - 1 ? (
          <button
            onClick={onComplete}
            className="w-full py-4 bg-accent hover:bg-accent-hover text-white font-extrabold rounded-cta shadow-glow-accent transition flex items-center justify-center gap-2 text-base"
          >
            <span>Get Started</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        ) : (
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSlide((prev) => Math.max(0, prev - 1))}
              className={`text-xs font-semibold text-slate-400 ${slide === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            >
              Back
            </button>
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-navy text-white font-bold rounded-full shadow hover:bg-slate-800 transition flex items-center gap-2 text-sm"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
