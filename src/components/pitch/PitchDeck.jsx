import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  MessageSquare, 
  Smartphone, 
  Layers, 
  Maximize2 
} from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { Slide1Title } from './Slide1Title';
import { Slide2ProblemCustomer } from './Slide2ProblemCustomer';
import { Slide3ProblemShopRider } from './Slide3ProblemShopRider';
import { Slide4SolutionDemo } from './Slide4SolutionDemo';
import { Slide5HowItWorks } from './Slide5HowItWorks';
import { Slide6MarketOpportunity } from './Slide6MarketOpportunity';
import { Slide7PhaseSystem } from './Slide7PhaseSystem';
import { Slide8BusinessModel } from './Slide8BusinessModel';
import { Slide9TractionRoadmap } from './Slide9TractionRoadmap';
import { Slide10TheAsk } from './Slide10TheAsk';

export const PitchDeck = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const { setCurrentView } = useDemo();

  const totalSlides = 10;

  const speakerNotes = [
    "Slide 1: Welcome investors. In the next 12 minutes, we'll demonstrate why ₹1 Crore seed investment in ZONIN unlocks the ₹240 Cr Pune hyperlocal kirana market.",
    "Slide 2: Quick commerce platforms like Blinkit & Zepto charge a 40-80% price premium over local kiranas. A 5kg Aashirvaad Atta costs ₹280 at kirana vs ₹320+ on q-commerce.",
    "Slide 3: Kirana shop owners earn ₹25,000-60,000/month. They are losing footfall to dark stores despite having the stock. ZONIN gives them the digital infrastructure to compete.",
    "Slide 4: Let's see the 3 live apps working in real time! Click 'Launch Customer App' to see live order placement, 30s auction, and rider dispatch.",
    "Slide 5: Why 30 seconds? Urgency creates fair competition between shops. The closest and most prepared shop wins — not the one with the biggest ad budget.",
    "Slide 6: Pune has 73 Lakh population with 85,000+ active kirana stores. Our SOM target is ₹240 Crore GMV in Year 1-2.",
    "Slide 7: Our operational moat is the 27-Phase System. Riders stay strictly within 2km zones. Zero dead mileage and double-order bundling.",
    "Slide 8: Unit Economics: Average Order Value is ₹480. Net platform revenue per order is ₹20 after paying ₹35 rider fee.",
    "Slide 9: Roadmap: Q1 2026 pilot launch in B1-A4 Kalewadi Phase with 5 shops and 200 beta customers.",
    "Slide 10: We are raising ₹1 Crore in Seed funding for 3-month runway to full PCMC coverage and 100 onboarded kiranas."
  ];

  // Auto Play timer
  useEffect(() => {
    let timer = null;
    if (autoPlay) {
      timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
      }, 20000);
    }
    return () => clearInterval(timer);
  }, [autoPlay]);

  // Keyboard navigation listeners (ArrowLeft, ArrowRight, 'N' for speaker notes)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        setCurrentSlide((prev) => Math.min(totalSlides - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'n' || e.key === 'N') {
        setShowSpeakerNotes((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const renderSlide = () => {
    switch (currentSlide) {
      case 0: return <Slide1Title />;
      case 1: return <Slide2ProblemCustomer />;
      case 2: return <Slide3ProblemShopRider />;
      case 3: return <Slide4SolutionDemo onLaunchDemo={(view) => setCurrentView(view)} />;
      case 4: return <Slide5HowItWorks />;
      case 5: return <Slide6MarketOpportunity />;
      case 6: return <Slide7PhaseSystem />;
      case 7: return <Slide8BusinessModel />;
      case 8: return <Slide9TractionRoadmap />;
      case 9: return <Slide10TheAsk onLaunchDemo={() => setCurrentView('customer')} />;
      default: return <Slide1Title />;
    }
  };

  return (
    <div className="w-full h-full min-h-[90vh] bg-[#1A1A2E] text-white flex flex-col justify-between relative overflow-hidden font-sans select-none">
      
      {/* Slide Presentation Canvas */}
      <div className="flex-1 relative flex items-center justify-center p-4 md:p-8 overflow-y-auto">
        <div className="w-full max-w-6xl mx-auto transition-all duration-500">
          {renderSlide()}
        </div>
      </div>

      {/* Speaker Notes Drawer (Toggled with 'N' key or button) */}
      {showSpeakerNotes && (
        <div className="bg-navy-dark border-t border-accent/40 p-4 text-xs font-sans text-amber shadow-2xl relative z-40 animate-bounce-spring">
          <div className="max-w-6xl mx-auto flex items-start justify-between gap-4">
            <div>
              <span className="font-black uppercase tracking-wider text-accent block mb-1">
                🗣️ Speaker Notes (Slide {currentSlide + 1} of 10) [Press 'N' to Hide]
              </span>
              <p className="text-slate-200 leading-relaxed font-medium">
                {speakerNotes[currentSlide]}
              </p>
            </div>

            <button
              onClick={() => setShowSpeakerNotes(false)}
              className="text-slate-400 hover:text-white text-xs font-bold px-2 py-1 bg-white/10 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Persistent Bottom Presentation Control Bar */}
      <div className="bg-[#0F0F1D] border-t border-white/10 px-4 py-3 flex items-center justify-between z-30 shadow-2xl text-xs">
        {/* Left branding */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-accent font-black text-white text-xs flex items-center justify-center">Z</div>
          <span className="font-extrabold tracking-wider hidden sm:inline">ZONIN Pitch Deck</span>
          <span className="text-slate-500 hidden md:inline">• Pune Seed Round (₹1 Crore)</span>
        </div>

        {/* Slide Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
            disabled={currentSlide === 0}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="font-mono font-bold text-amber text-xs">
            Slide {currentSlide + 1} / {totalSlides}
          </span>

          <button
            onClick={() => setCurrentSlide((prev) => Math.min(totalSlides - 1, prev + 1))}
            disabled={currentSlide === totalSlides - 1}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Action Toggles */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAutoPlay(!autoPlay)}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-bold transition text-[11px] ${
              autoPlay ? 'bg-mint text-navy font-black' : 'bg-white/10 text-slate-300 hover:bg-white/20'
            }`}
          >
            {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{autoPlay ? 'Auto (20s)' : 'Auto Play'}</span>
          </button>

          <button
            onClick={() => setShowSpeakerNotes(!showSpeakerNotes)}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-bold transition text-[11px] ${
              showSpeakerNotes ? 'bg-amber text-navy font-black' : 'bg-white/10 text-slate-300 hover:bg-white/20'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Notes ('N')</span>
          </button>

          <button
            onClick={() => setCurrentView('customer')}
            className="px-3 py-1.5 bg-accent hover:bg-accent-hover text-white font-extrabold rounded-lg shadow-glow-accent transition flex items-center gap-1 text-[11px]"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Launch Live App</span>
          </button>
        </div>
      </div>
    </div>
  );
};
