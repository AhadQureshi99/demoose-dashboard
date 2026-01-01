import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Workouts from "./pages/Workouts";
import AddWorkout from "./pages/AddWorkout";
import DietPlan from "./pages/DietPlan";
import Challenge from "./pages/Challenge";
import ChallengeDetail from "./pages/ChallengeDetail";
import Login from "./pages/Forms/Login";
import ForgotPassword from "./pages/Forms/ForgotPassword";
import VerifyOTP from "./pages/Forms/VerifyOTP";
import ResetPassword from "./pages/Forms/ResetPassword";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/workouts" element={<Workouts />} />
        <Route path="/workouts/add" element={<AddWorkout />} />
        <Route path="/diet-plan" element={<DietPlan />} />
        <Route path="/challenge" element={<Challenge />} />
        <Route path="/challenge/:id" element={<ChallengeDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>
    </Router>
  );
};

export default App;
