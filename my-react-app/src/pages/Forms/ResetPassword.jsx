import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LiaLockSolid } from "react-icons/lia";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { BsPatchCheckFill } from "react-icons/bs";

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: hook API here, then show success on success response
    setShowSuccess(true);
  };
  return (
    <div className="min-h-screen flex bg-black text-white relative">
      <div className="w-full md:w-[45%] bg-[#0b0b0b] flex flex-col justify-between items-center px-8 sm:px-12 lg:px-16 py-10 text-center">
        <div>
          <div className="flex flex-col items-center mb-10">
            <img src="/logo.png" alt="Dmoose" className="h-20 w-auto mb-3" />
          </div>
          <p className="text-center font-bold text-2xl">
            Create a New Password
          </p>

          <p className="text-sm text-[#C3C3C3] mb-10 mt-4 text-center whitespace-nowrap">
            Your new password must be unique from those previously used.
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto text-left">
            <div className="mb-4">
              <div className="flex items-center border border-[#B3B3B3] rounded-sm bg-transparent px-4 py-3 text-sm text-gray-100">
                <span className="mr-3 text-gray-400 text-sm">
                  <LiaLockSolid />
                </span>
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New Password"
                  className="w-full bg-transparent outline-none placeholder:text-gray-500 text-gray-100"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  className="ml-3 text-gray-400 hover:text-gray-200 text-sm focus:outline-none flex items-center"
                  aria-label={
                    showNewPassword ? "Hide password" : "Show password"
                  }
                >
                  {showNewPassword ? (
                    <AiOutlineEyeInvisible />
                  ) : (
                    <AiOutlineEye />
                  )}
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center border border-[#B3B3B3] rounded-sm bg-transparent px-4 py-3 text-sm text-gray-100">
                <span className="mr-3 text-gray-400 text-sm">
                  <LiaLockSolid />
                </span>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm Password"
                  className="w-full bg-transparent outline-none placeholder:text-gray-500 text-gray-100"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="ml-3 text-gray-400 hover:text-gray-200 text-sm focus:outline-none flex items-center"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <AiOutlineEyeInvisible />
                  ) : (
                    <AiOutlineEye />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-[80px] w-full rounded-lg bg-[#e62433] hover:bg-[#c71f2b] text-white py-3 text-sm font-semibold transition-colors duration-150"
            >
              Reset Password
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

      {showSuccess && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-40">
          <div className="bg-white rounded-xl shadow-2xl w-[90%] max-w-md px-10 py-8 text-center text-black">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center">
              <BsPatchCheckFill className="h-24 w-24 text-[#e62433]" />
            </div>
            <h2 className="mb-2 text-2xl font-bold text-gray-900">
              Password Changed!
            </h2>
            <p className="mb-8 text-sm text-gray-500">
              Your password has been changed successfully.
            </p>
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="w-full rounded-lg bg-[#e62433] py-3 text-sm font-semibold text-white hover:bg-[#c71f2b] transition-colors duration-150"
            >
              Back To Login
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResetPassword;
