import React from "react";

const Navbar = () => {
  return (
    <header className="flex items-center justify-between h-20 bg-[#2a2a2a] px-8 border-b border-zinc-700/60">
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-2">
          <span className="text-lg">🖐️</span>
          <p
            className="text-sm font-medium"
            style={{
              fontFamily:
                "Poppins, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            Welcome Paula,
          </p>
        </div>
        <p className="text-[11px] text-zinc-400 mt-1">
          Welcome back. Manage all zones of your fitness business here.
        </p>
      </div>

      <div className="flex items-center pl-6 border-l border-zinc-700/70">
        <div className="border border-zinc-600 rounded-full px-6 py-2 text-[11px] text-zinc-200 min-w-[140px] text-center">
          All zones
        </div>
      </div>
    </header>
  );
};

export default Navbar;
