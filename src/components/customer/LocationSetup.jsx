import React, { useState } from 'react';
import { MapPin, Navigation, CheckCircle2, Building, Home, Briefcase, Search } from 'lucide-react';
import { PUNE_PHASES } from '../../data/mockData';

export const LocationSetup = ({ onAddressSaved }) => {
  const [isGpsSearching, setIsGpsSearching] = useState(false);
  const [confirmedAddress, setConfirmedAddress] = useState(null);

  // Manual Form
  const [flat, setFlat] = useState('Flat 204, Shri Sai Apartments');
  const [building, setBuilding] = useState('Shanti Heights');
  const [locality, setLocality] = useState('Kalewadi Main & Rahatani (B1-A4)');
  const [pincode, setPincode] = useState('411017');
  const [label, setLabel] = useState('Home');

  const handleUseGps = () => {
    setIsGpsSearching(true);
    setTimeout(() => {
      setIsGpsSearching(false);
      setConfirmedAddress({
        label: 'Current Location',
        flat: 'Flat 204, Shri Sai Apartments',
        building: 'Kalewadi Main Road',
        locality: 'Kalewadi (PCMC Phase B1-A4)',
        city: 'PCMC, Pune',
        pincode: '411017'
      });
    }, 1200);
  };

  const handleSaveForm = (e) => {
    e.preventDefault();
    setConfirmedAddress({
      label,
      flat,
      building,
      locality,
      city: 'PCMC, Pune',
      pincode
    });
  };

  // Flatten all Pune localities for selector
  const allLocalities = [...PUNE_PHASES.B1, ...PUNE_PHASES.B2];

  return (
    <div className="w-full h-full min-h-[600px] bg-[#F7F8FC] flex flex-col justify-between p-6 overflow-y-auto">
      <div>
        {/* Animated Map Banner */}
        <div className="w-full h-40 bg-slate-900 rounded-2xl mb-6 relative overflow-hidden flex items-center justify-center border border-white/10 shadow-inner">
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#E94560_1px,transparent_1px)] [background-size:16px_16px]" />
          
          {/* Pulsing Pin */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center shadow-glow-accent animate-bounce">
              <MapPin className="w-7 h-7" />
            </div>
            <div className="w-8 h-2 bg-black/40 rounded-full blur-sm mt-1 animate-pulse" />
          </div>

          <div className="absolute bottom-2 left-3 bg-black/70 backdrop-blur px-2.5 py-1 rounded-md text-[10px] text-white flex items-center gap-1.5 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-mint animate-ping" />
            <span>Pune & PCMC Hyperlocal Network</span>
          </div>
        </div>

        <h1 className="text-2xl font-black text-navy mb-1">Where should we deliver?</h1>
        <p className="text-xs text-slate-500 mb-6">
          We match you with kirana stores within 2km of your address.
        </p>

        {/* GPS Button */}
        <button
          onClick={handleUseGps}
          disabled={isGpsSearching}
          className="w-full py-3.5 px-4 bg-navy hover:bg-slate-800 text-white font-bold rounded-xl shadow transition flex items-center justify-center gap-2 mb-6"
        >
          <Navigation className={`w-5 h-5 text-accent ${isGpsSearching ? 'animate-spin' : ''}`} />
          <span>{isGpsSearching ? 'Detecting Pune GPS Location...' : 'Use My Current Location'}</span>
        </button>

        {/* Confirmation Card Overlay */}
        {confirmedAddress ? (
          <div className="bg-white p-5 rounded-2xl shadow-lg border border-mint/40 mb-6 animate-bounce-spring">
            <div className="flex items-center gap-2 text-mint-dark font-extrabold text-sm mb-3">
              <CheckCircle2 className="w-5 h-5 text-mint" />
              <span>Location Detected!</span>
            </div>
            <div className="text-xs text-navy font-bold">{confirmedAddress.flat}</div>
            <div className="text-xs text-slate-600">{confirmedAddress.building}, {confirmedAddress.locality}</div>
            <div className="text-[11px] text-slate-400 mt-1">{confirmedAddress.city} - {confirmedAddress.pincode}</div>

            <button
              onClick={onAddressSaved}
              className="w-full mt-4 py-3 bg-accent hover:bg-accent-hover text-white font-extrabold rounded-cta shadow-glow-accent transition text-sm"
            >
              This looks right! Confirm & Continue
            </button>
          </div>
        ) : (
          /* Manual Address Entry Form */
          <form onSubmit={handleSaveForm} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-3">
            <div className="text-xs font-extrabold text-navy uppercase tracking-wider mb-1">
              Enter Address Details
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-600 mb-1 block">Flat / House / Shop No.</label>
              <input
                type="text"
                required
                value={flat}
                onChange={(e) => setFlat(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-navy focus:outline-none focus:border-navy"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-600 mb-1 block">Building / Society Name</label>
              <input
                type="text"
                required
                value={building}
                onChange={(e) => setBuilding(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-navy focus:outline-none focus:border-navy"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-600 mb-1 block">Pune Locality / Zone Phase</label>
              <select
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-navy focus:outline-none focus:border-navy"
              >
                {allLocalities.map((loc) => (
                  <option key={loc.id} value={`${loc.name} (${loc.id})`}>
                    {loc.city}: {loc.name} [{loc.id}]
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-[11px] font-semibold text-slate-600 mb-1 block">Pincode</label>
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-navy focus:outline-none focus:border-navy"
                />
              </div>

              <div className="flex-1">
                <label className="text-[11px] font-semibold text-slate-600 mb-1 block">Label</label>
                <div className="flex gap-1">
                  {['Home', 'Work', 'Other'].map((lbl) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setLabel(lbl)}
                      className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold border transition ${
                        label === lbl
                          ? 'bg-accent text-white border-accent'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 bg-mint hover:bg-mint-dark text-navy font-black rounded-xl shadow transition text-xs uppercase tracking-wider"
            >
              Save Address & Explore Kiranas
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
