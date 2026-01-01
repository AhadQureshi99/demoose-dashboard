import React from "react";
import { Sidebar, Navbar } from "../imports";

const ChallengeDetail = () => {
  return (
    <div className="min-h-screen bg-[#1f1f1f] text-white">
      <Sidebar />

      <main className="bg-[#2a2a2a] ml-56 min-h-screen pb-10">
        <Navbar />

        <section className="mt-6 mx-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-base font-semibold">John</h1>
            <button className="inline-flex items-center gap-2 rounded-full bg-[#2f2f2f] border border-[#555555] px-4 py-1 text-[11px] text-zinc-100">
              <span>Week 6</span>
              <span className="text-[9px]">▾</span>
            </button>
          </div>

          <div className="bg-[#2a1417] rounded-md px-5 py-3 flex items-center justify-between mb-6 text-[11px]">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-md bg-[#3a2527]" />
              <div>
                <p className="text-[11px] font-semibold">Week 6</p>
                <p className="text-[10px] text-[#ff4b4b]">Uploaded week</p>
                <p className="text-[10px] text-zinc-300">Mental Strength</p>
              </div>
            </div>
            <div className="flex items-center">
              <span className="inline-flex items-center rounded-full bg-[#06853b] text-[10px] px-4 py-1 font-semibold">
                Submitted
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1.6fr] gap-8 items-stretch">
            {/* Before column */}
            <div className="flex flex-col">
              <div className="flex-1 flex flex-col">
                <p className="mb-2 text-xs font-semibold">Before</p>
                <div className="bg-[#211f25] rounded-[18px] overflow-hidden mb-4 flex-1 flex items-center justify-center">
                  <img
                    src="/before.jpg"
                    alt="Before"
                    className="w-[250px] h-full object-cover"
                  />
                </div>
              </div>

              <p className="mb-2 text-xs font-semibold">Weekly Notes:</p>
              <div className="bg-[#2a1417] rounded-md px-4 py-3 text-[11px] text-zinc-300">
                Add your notes here and keep track, we're proud of your
                progress!
              </div>
            </div>

            {/* After column */}
            <div className="flex flex-col">
              <div className="flex-1 flex flex-col">
                <p className="mb-2 text-xs font-semibold">After</p>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="mb-2 text-[11px] font-semibold">Front</p>
                    <div className="bg-[#211f25] rounded-[18px] overflow-hidden h-40 flex items-center justify-center">
                      <img
                        src="/front.jpg"
                        alt="Front"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-[11px] font-semibold">Back</p>
                    <div className="bg-[#211f25] rounded-[18px] overflow-hidden h-40 flex items-center justify-center">
                      <img
                        src="/back.jpg"
                        alt="Back"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-[11px] font-semibold">Left</p>
                    <div className="bg-[#211f25] rounded-[18px] overflow-hidden h-40 flex items-center justify-center">
                      <img
                        src="/left.jpg"
                        alt="Left"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-[11px] font-semibold">Right</p>
                    <div className="bg-[#211f25] rounded-[18px] overflow-hidden h-40 flex items-center justify-center">
                      <img
                        src="/right.jpg"
                        alt="Right"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <p className="mb-2 text-xs font-semibold">Weekly Notes:</p>
              <div className="bg-[#2a1417] rounded-md px-4 py-3 text-[11px] text-zinc-300">
                Add your notes here and keep track, we're proud of your
                progress!
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ChallengeDetail;
