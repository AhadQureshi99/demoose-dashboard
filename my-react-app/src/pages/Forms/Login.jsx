// Login page with split layout and styled form
import React, { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { LiaLockSolid } from "react-icons/lia";
import { Link } from "react-router-dom";

const Login = () => {
  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Controls show / hide password
  const [showPassword, setShowPassword] = useState(false);

  // Prevent default submit for now (hook API here later)
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    // Root layout: left (form) + right (image / quote)
    <div className="min-h-screen flex bg-black text-white">
      <div className="w-full md:w-[45%] bg-[#0b0b0b] flex flex-col justify-between items-center px-8 sm:px-12 lg:px-16 py-10 text-center">
        <div>
          {/* Brand logo */}
          <div className="flex flex-col items-center mb-10">
            <img src="/logo.png" alt="Dmoose" className="h-20 w-auto mb-3" />
          </div>

          {/* Tagline text */}
          <p className="text-sm text-[#C3C3C3] max-w-sm mb-10 text-center leading-relaxed">
            Managing made delightful. Login now to experience it.
          </p>

          {/* Login form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 max-w-md mx-auto text-left"
          >
            {/* Email field */}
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

            {/* Password field with show / hide toggle */}
            <div className="relative">
              <label className="absolute -top-2 left-4 bg-[#0b0b0b] px-1 text-[10px] uppercase tracking-wide text-gray-400">
                Password
              </label>
              <div className="flex items-center border border-[#B3B3B3] rounded-sm bg-transparent px-4 py-3 text-sm text-gray-100">
                <span className="mr-3 text-gray-400 text-sm">
                  <LiaLockSolid />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-transparent outline-none placeholder:text-gray-500 text-gray-100"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="ml-3 text-gray-400 hover:text-gray-200 text-sm focus:outline-none flex items-center"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                </button>
              </div>
            </div>

            {/* Remember me + forgot password */}
            <div className="flex items-center justify-between text-xs mt-1">
              <label className="inline-flex items-center gap-2 text-gray-300">
                <input
                  type="checkbox"
                  className="h-3 w-3 rounded border-gray-500 bg-transparent text-red-500 focus:ring-0"
                  defaultChecked
                />
                <span>Remember me</span>
              </label>
              <Link
              to="/forgot-password"
                type="button"
                className="text-[11px] text-red-500 hover:underline"
              >
                Forget Password?
              </Link>
            </div>

            {/* Primary action button */}
            <button
              type="submit"
              className="mt-4 w-full bg-[#e62433] hover:bg-[#c71f2b] text-white py-3 rounded-lg text-sm font-semibold transition-colors duration-150"
            >
              Login
            </button>
          </form>
        </div>

        {/* Footer copyright */}
        <p className="mt-10 text-[11px] text-[#C3C3C3] text-center">
          © 2025 Dmoose | All Rights Reserved
        </p>
      </div>

      {/* Right side: hero image with quote */}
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
            {/* Decorative quote mark */}
            <div className="mb-4 flex">
              <span className="inline-block w-[22.06px] h-[40px] text-[40px] leading-none">
                “
              </span>
            </div>
            {/* Motivational quote text */}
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

export default Login;
