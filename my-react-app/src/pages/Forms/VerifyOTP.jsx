import React, { useState } from "react";

// OTP verification screen with 4-digit code
const VerifyOTP = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);

  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const updated = [...otp];
    updated[index] = value;
    setOtp(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <div className="min-h-screen flex bg-black text-white">
      <div className="w-full md:w-[45%] bg-[#0b0b0b] flex flex-col justify-between items-center px-8 sm:px-12 lg:px-16 py-10 text-center">
        <div>
          <div className="flex flex-col items-center mb-10">
            <img src="/logo.png" alt="Dmoose" className="h-20 w-auto mb-3" />
          </div>
          <p className="text-center font-bold text-2xl">Enter OTP Code</p>

          <p className="text-sm text-[#C3C3C3] max-w-sm mb-10 mt-5 text-center leading-relaxed">
            Enter the verification code we just sent on your email address.
          </p>

          <form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto text-center"
          >
            <div className="flex justify-center gap-4 mt-4">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-md bg-[#2b202d] text-white text-lg text-center outline-none border border-[#3b3038] focus:border-[#e62433] transition-colors"
                />
              ))}
            </div>

            <button
              type="submit"
              className="mt-[80px] w-full rounded-lg bg-[#e62433] hover:bg-[#c71f2b] text-white py-3 text-sm font-semibold transition-colors duration-150"
            >
              Verify
            </button>
          </form>
        </div>

        <p className="mt-10 text-[11px] text-[#C3C3C3] text-center">
          © 2025 Dmoose | All Rights Reserved
        </p>
      </div>

      <div className="hidden md:block w-[55%] relative">
        <div className="absolute inset-0">
          <img
            src="/login.jpg"
            alt="Workout"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative h-full flex items-end p-10 lg:p-16">
          <div className="max-w-md ml-auto text-white">
            <div className="mb-4 flex">
              <span className="inline-block w-[22.06px] h-[40px] text-[40px] leading-none">
                “
              </span>
            </div>
            <p className="text-lg font-bold leading-relaxed">
              Discover the power of change
              <br />
              and adopt a fresh approach to
              <br />
              life.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
