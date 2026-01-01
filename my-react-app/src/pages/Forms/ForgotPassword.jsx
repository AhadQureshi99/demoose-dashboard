import React, { useState } from "react";

// Forgot password screen with email capture
const ForgotPassword = () => {
  const [email, setEmail] = useState("");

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
          <p className="text-center font-bold text-2xl">Forgot Password?</p>

          <p className="text-sm text-[#C3C3C3] mb-10 mt-5 text-center whitespace-nowrap">
            Don't worry! It occurs. Please enter the email address linked with
            your account.
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto text-left">
            <div className="relative">
              <label className="absolute -top-2 left-4 bg-[#0b0b0b] px-1 text-[10px] uppercase tracking-wide text-gray-400">
                Enter Email Address
              </label>
              <div className="flex items-center border border-[#B3B3B3] rounded-sm bg-transparent px-4 py-3 text-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jhon324@gmail.com"
                  className="w-full bg-transparent outline-none placeholder:text-gray-500 text-gray-100"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-[80px] w-full rounded-lg bg-[#e62433] hover:bg-[#c71f2b] text-white py-3 text-sm font-semibold transition-colors duration-150"
            >
              Send Code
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

export default ForgotPassword;
