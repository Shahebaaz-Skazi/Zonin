import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';

export const OTPVerification = ({ phone, onVerifySuccess, onBack }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [seconds, setSeconds] = useState(30);
  const [error, setError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    let timer = null;
    if (seconds > 0) {
      timer = setInterval(() => setSeconds((prev) => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [seconds]);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    setError(false);

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-advance
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto submit if complete
    if (newOtp.every((val) => val !== '')) {
      verifyCode(newOtp.join(''));
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const verifyCode = (code) => {
    if (code === '123456') {
      setIsSuccess(true);
      setError(false);
      setTimeout(() => {
        onVerifySuccess();
      }, 900);
    } else {
      setError(true);
      setIsSuccess(false);
    }
  };

  const maskedPhone = phone ? `+91 ${phone.slice(0, 2)}*** *${phone.slice(-4)}` : '+91 98221 *****';

  return (
    <div className="w-full h-full min-h-[600px] bg-[#F7F8FC] flex flex-col justify-between p-6">
      <div>
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-navy mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <h1 className="text-2xl font-black text-navy mb-1">Verify your number</h1>
        <p className="text-xs text-slate-500 mb-6">
          OTP sent to <span className="font-bold text-navy">{maskedPhone}</span>
        </p>

        {/* Demo Hint Banner */}
        <div className="mb-6 px-3 py-2 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-between text-xs text-amber-800">
          <span>Demo Verification Code:</span>
          <span className="font-mono font-black text-accent bg-white px-2 py-0.5 rounded shadow-sm">123456</span>
        </div>

        {/* OTP Input Boxes */}
        <div className={`flex justify-between gap-2 mb-6 ${error ? 'animate-shake' : ''}`}>
          {otp.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => (inputRefs.current[idx] = el)}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className={`w-12 h-14 text-center text-xl font-black rounded-xl border transition-all shadow-sm focus:outline-none ${
                isSuccess
                  ? 'bg-mint/10 border-mint text-mint-dark'
                  : error
                  ? 'bg-rose-50 border-rose-500 text-rose-600'
                  : digit
                  ? 'border-accent bg-white text-navy ring-2 ring-accent/20'
                  : 'bg-white border-slate-200 focus:border-navy'
              }`}
            />
          ))}
        </div>

        {/* Feedback messages */}
        {isSuccess && (
          <div className="flex items-center gap-2 text-mint font-bold text-xs bg-mint/10 p-3 rounded-xl mb-4">
            <CheckCircle2 className="w-5 h-5 text-mint" />
            <span>Number Verified! Loading your neighborhood map...</span>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 text-rose-600 font-bold text-xs bg-rose-50 p-3 rounded-xl mb-4">
            <AlertCircle className="w-5 h-5 text-rose-500" />
            <span>Incorrect OTP. Use "123456" for demo.</span>
          </div>
        )}

        {/* Resend Countdown */}
        <div className="text-center text-xs text-slate-500 mt-2">
          {seconds > 0 ? (
            <span>Resend OTP in <strong className="text-navy">0:{seconds < 10 ? `0${seconds}` : seconds}</strong></span>
          ) : (
            <button
              onClick={() => setSeconds(30)}
              className="text-accent font-bold underline hover:text-accent-hover"
            >
              Resend OTP Code
            </button>
          )}
        </div>
      </div>

      <div className="text-center text-[11px] text-slate-400 pb-2">
        Need help? Contact ZONIN Support
      </div>
    </div>
  );
};
