import React, { useState } from 'react';
import { ArrowRight, Lock, CheckCircle2, ChevronDown } from 'lucide-react';

export const PhoneLogin = ({ userPhone, setUserPhone, onSendOTP }) => {
  const [phone, setPhone] = useState(userPhone || '');
  const [showCountryPicker, setShowCountryPicker] = useState(false);

  const isValid = phone.replace(/\D/g, '').length === 10;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) {
      setUserPhone(phone);
      onSendOTP();
    }
  };

  return (
    <div className="w-full h-full min-h-[600px] bg-[#F7F8FC] flex flex-col justify-between p-6">
      {/* Top Header */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center font-black text-white text-sm">
            Z
          </div>
          <span className="font-extrabold text-navy text-lg">ZONIN</span>
        </div>

        <h1 className="text-2xl font-black text-navy mb-2">
          Enter your mobile number
        </h1>
        <p className="text-xs text-slate-500 mb-8">
          We'll send you a verification code to access Pune kiranas.
        </p>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="relative">
            <div className="flex items-center gap-2">
              {/* Country selector */}
              <button
                type="button"
                onClick={() => setShowCountryPicker(!showCountryPicker)}
                className="flex items-center gap-1.5 px-3 py-3.5 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 transition"
              >
                <span className="text-base">🇮🇳</span>
                <span className="text-sm font-bold text-navy">+91</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {/* Number Input */}
              <div className="flex-1 relative">
                <input
                  type="tel"
                  maxLength={10}
                  placeholder="98221 45678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  className={`w-full py-3.5 px-4 bg-white border rounded-xl font-bold text-base text-navy placeholder:text-slate-300 shadow-sm focus:outline-none transition-all ${
                    isValid
                      ? 'border-mint ring-2 ring-mint/20 text-mint-dark'
                      : phone.length > 0
                      ? 'border-accent ring-2 ring-accent/20'
                      : 'border-slate-200 focus:border-navy'
                  }`}
                />
                {isValid && (
                  <CheckCircle2 className="w-5 h-5 text-mint absolute right-3 top-1/2 -translate-y-1/2" />
                )}
              </div>
            </div>

            {/* Country Picker Dropdown */}
            {showCountryPicker && (
              <div className="absolute top-14 left-0 z-30 w-48 bg-white rounded-xl shadow-xl border border-slate-100 p-2 text-xs">
                <div className="p-2 font-bold text-slate-400 border-b">Select Country</div>
                <div className="p-2 hover:bg-slate-50 rounded font-semibold text-navy flex items-center justify-between cursor-pointer" onClick={() => setShowCountryPicker(false)}>
                  <span>🇮🇳 India (+91)</span>
                  <span className="text-mint font-bold">Default</span>
                </div>
              </div>
            )}
          </div>

          {/* Send OTP CTA */}
          <button
            type="submit"
            disabled={!isValid}
            className={`w-full py-4 rounded-cta font-extrabold text-white flex items-center justify-center gap-2 transition-all mt-4 ${
              isValid
                ? 'bg-accent shadow-glow-accent hover:bg-accent-hover cursor-pointer'
                : 'bg-slate-300 text-slate-500 cursor-not-allowed'
            }`}
          >
            <span>Send OTP Code</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>

      {/* Terms & Privacy Footer */}
      <div className="text-center pb-2">
        <div className="flex items-center justify-center gap-1 text-[11px] text-slate-400 mb-2">
          <Lock className="w-3 h-3 text-slate-400" />
          <span>Encrypted 256-bit Secure Authentication</span>
        </div>
        <p className="text-[10px] text-slate-400 leading-tight">
          By continuing you agree to our{' '}
          <span className="text-accent underline cursor-pointer">Terms & Conditions</span> and{' '}
          <span className="text-accent underline cursor-pointer">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
};
