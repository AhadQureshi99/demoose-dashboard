import React from "react";
import { Sidebar, Navbar } from "../imports";
import { useNavigate } from "react-router-dom";
import { FiClock, FiActivity, FiZap, FiTrash2, FiMenu } from "react-icons/fi";

const days = ["Day 1", "Day 2", "Day 3", "Day 4"];
const weeks = ["Week 1", "Week 2"];

const Workouts = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#1f1f1f] text-white">
      <Sidebar />

      <main className="bg-[#2a2a2a] ml-56 min-h-screen pb-10">
        <Navbar />

        <section className="mt-6 mx-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold">Workouts</h1>

              <div className="flex items-center bg-[#2b2b2b] border border-zinc-700 rounded-full px-4 py-1.5 text-xs text-zinc-200 min-w-[220px]">
                <input
                  type="text"
                  placeholder="Search"
                  className="flex-1 bg-transparent outline-none placeholder:text-zinc-400 text-xs"
                />
                <span className="ml-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#1f1f1f]">
                  <FiMenu className="text-[11px]" />
                </span>
              </div>
            </div>

            <button
              className="flex items-center gap-1.5 bg-white text-black rounded-md px-4 py-2 text-xs font-medium shadow-sm"
              onClick={() => navigate("/workouts/add")}
            >
              <span className="text-[14px] font-semibold leading-none text-black">
                +
              </span>
              <span>Add Workout</span>
            </button>
          </div>

          {weeks.map((weekLabel, weekIndex) => (
            <div key={weekLabel} className={weekIndex === 0 ? "mt-4" : "mt-8"}>
              <div className="bg-black px-6 py-3 text-white">
                <p className="text-sm font-semibold">{weekLabel}</p>
                <div className="mt-1 grid grid-cols-4 text-[11px] font-semibold text-zinc-200">
                  <span>Day 1</span>
                  <span>Day 2</span>
                  <span>Day 3</span>
                  <span>Day 4</span>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {days.map((day) => (
                    <div
                      key={`${weekLabel}-${day}`}
                      className="bg-[#111111] rounded-[14px] overflow-hidden shadow-lg"
                    >
                      <div className="relative h-40 w-full">
                        <img
                          src="/workoutimage.png"
                          alt="Workout"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute left-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#f3d6d8] shadow-md">
                          <div className="flex h-5 w-5 items-center justify-center rounded-[6px] border border-[#e62433] bg-white">
                            <FiTrash2 className="text-[10px] text-[#e62433]" />
                          </div>
                        </div>
                      </div>

                      <div className="px-4 py-3 pb-4">
                        <p className="text-[13px] font-semibold text-center">
                          Arms Exercise
                        </p>

                        <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-300">
                          <div className="flex items-center gap-2">
                            <FiClock className="text-[13px]" />
                            <div className="flex flex-col leading-tight">
                              <span>Time</span>
                              <span className="text-white">20 min</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <FiActivity className="text-[13px]" />
                            <div className="flex flex-col leading-tight">
                              <span>Burn</span>
                              <span className="text-white">95 kcal</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Workouts;
