import React from "react";
import { NavLink } from "react-router-dom";
import { HiOutlineUsers } from "react-icons/hi2";
import { LuDumbbell, LuBookOpen, LuTrophy } from "react-icons/lu";

const Sidebar = () => {
  return (
    <aside className="fixed inset-y-0 left-0 h-screen w-56 bg-black text-white flex flex-col justify-between py-8 px-6">
      <div>
        <div className="flex flex-col items-center mb-10">
          <img src="/logo.png" alt="Dmoose" className="h-14 w-auto mb-3" />
        </div>

        <nav className="space-y-3 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-4 py-2 text-xs font-medium ${
                isActive
                  ? "bg-[#e62433] text-white"
                  : "text-zinc-300 hover:bg-zinc-800"
              }`
            }
          >
            <HiOutlineUsers className="text-sm" />
            <span>Users</span>
          </NavLink>
          <NavLink
            to="/workouts"
            className={({ isActive }) =>
              `flex w-full items-center gap-3 rounded-md px-4 py-2 text-xs font-medium text-left ${
                isActive
                  ? "bg-[#e62433] text-white"
                  : "text-zinc-300 hover:bg-zinc-800"
              }`
            }
          >
            <LuDumbbell className="text-sm" />
            <span>Workouts</span>
          </NavLink>
          <NavLink
            to="/diet-plan"
            className={({ isActive }) =>
              `flex w-full items-center gap-3 rounded-md px-4 py-2 text-xs font-medium text-left ${
                isActive
                  ? "bg-[#e62433] text-white"
                  : "text-zinc-300 hover:bg-zinc-800"
              }`
            }
          >
            <LuBookOpen className="text-sm" />
            <span>Diet Plan</span>
          </NavLink>
          <NavLink
            to="/challenge"
            className={({ isActive }) =>
              `flex w-full items-center gap-3 rounded-full px-4 py-2 text-xs font-medium text-left ${
                isActive
                  ? "bg-[#e62433] text-white"
                  : "text-zinc-300 hover:bg-zinc-800"
              }`
            }
          >
            <LuTrophy className="text-sm" />
            <span>Challenge</span>
          </NavLink>
        </nav>
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <button className="w-full rounded-md bg-[#e62433] px-4 py-2 text-[11px] font-medium text-white hover:bg-[#c71f2b]">
          Logout
        </button>
        <p className="text-[10px] text-zinc-500 text-center">
          © 2025 Dmoose | All Rights Reserved
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
