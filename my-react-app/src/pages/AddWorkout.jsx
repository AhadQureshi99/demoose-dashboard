import React, { useState } from "react";
import { Sidebar, Navbar } from "../imports";

const AddWorkout = () => {
  const [showEquipmentModal, setShowEquipmentModal] = useState(false);
  return (
    <div className="min-h-screen bg-[#1f1f1f] text-white">
      <Sidebar />

      <main className="bg-[#2a2a2a] ml-56 min-h-screen pb-10">
        <Navbar />

        <section className="mt-6 mx-8">
          <div className="flex gap-4 mb-6 text-[11px]">
            <div className="flex-1 max-w-xs">
              <p className="mb-1 font-semibold">Add Week</p>
              <div className="h-9 rounded-md bg-white border border-[#e0e0e0] flex items-center justify-between px-3 text-xs text-black">
                <span className="text-gray-600">Add day</span>
                <span className="text-[10px]">▾</span>
              </div>
            </div>

            <div className="flex-1 max-w-xs">
              <p className="mb-1 font-semibold">Add Day</p>
              <div className="h-9 rounded-md bg-white border border-[#e0e0e0] flex items-center justify-between px-3 text-xs text-black">
                <span className="text-gray-600">Add Day</span>
                <span className="text-[10px]">▾</span>
              </div>
            </div>

            <div className="flex-1 max-w-xs">
              <p className="mb-1 font-semibold">Workout Place</p>
              <div className="h-9 rounded-md bg-white border border-[#e0e0e0] flex items-center justify-between px-3 text-xs text-black">
                <span className="text-gray-600">In Gym</span>
                <span className="text-[10px]">▾</span>
              </div>
            </div>
          </div>

          <h2 className="text-xs font-semibold mb-3">Add new Exercise</h2>

          <div className="bg-white rounded-[14px] border border-[#e5e5e5] px-6 py-5 mb-6 text-black">
            <p className="text-xs font-semibold mb-4">Exercise information</p>

            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)] gap-6 text-[11px]">
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-gray-700">
                    Exercise Name
                  </label>
                  <input
                    type="text"
                    placeholder="Arms Exercise"
                    className="w-full h-9 rounded-md border border-[#dedede] bg-white px-3 text-[11px] text-gray-800 placeholder:text-gray-400 outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-gray-700">
                    Exercise Description
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Description"
                    className="w-full rounded-md border border-[#dedede] bg-white px-3 py-2 text-[11px] text-gray-800 placeholder:text-gray-400 outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-gray-700">
                    Select a Workout
                  </label>
                  <div className="h-9 rounded-md bg-white border border-[#dedede] flex items-center justify-between px-3 text-xs text-black">
                    <span className="text-gray-600">Select Workout</span>
                    <span className="text-[10px]">▾</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="h-40 w-40 md:h-48 md:w-48 rounded-md bg-[#f5eef7] flex flex-col items-center justify-center text-[11px] text-zinc-500">
                  <div className="mb-2 h-10 w-10 rounded-full bg-white/80" />
                  <span>Upload Video</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 text-[11px]">
              <button className="px-6 py-2 rounded-md border border-[#e62433] text-[#e62433] bg-white">
                Back
              </button>
              <button className="px-6 py-2 rounded-md bg-[#e62433] text-white">
                Save
              </button>
            </div>
          </div>

          <div className="bg-white rounded-[14px] border border-[#e5e5e5] px-6 py-5 mt-6 text-black">
            <p className="text-xs font-semibold mb-4">Workout information</p>

            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)] gap-6 text-[11px]">
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-gray-700">
                    Workout Name
                  </label>
                  <input
                    type="text"
                    placeholder="Arms Exercise"
                    className="w-full h-9 rounded-md border border-[#dedede] bg-white px-3 text-[11px] text-gray-800 placeholder:text-gray-400 outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-gray-700">
                    Workout Description
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Description"
                    className="w-full rounded-md border border-[#dedede] bg-white px-3 py-2 text-[11px] text-gray-800 placeholder:text-gray-400 outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-gray-700">
                      Category
                    </label>
                    <div className="h-9 rounded-md bg-white border border-[#dedede] flex items-center justify-between px-3 text-xs text-black">
                      <span className="text-gray-600">Category</span>
                      <span className="text-[10px]">▾</span>
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-gray-700">
                      Calories Burned
                    </label>
                    <input
                      type="text"
                      placeholder="340 Kcal"
                      className="w-full h-9 rounded-md border border-[#dedede] bg-white px-3 text-[11px] text-gray-800 placeholder:text-gray-400 outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-gray-700">
                      Duration
                    </label>
                    <input
                      type="text"
                      placeholder="35 mins"
                      className="w-full h-9 rounded-md border border-[#dedede] bg-white px-3 text-[11px] text-gray-800 placeholder:text-gray-400 outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-gray-700">
                      Level
                    </label>
                    <div className="h-9 rounded-md bg-white border border-[#dedede] flex items-center justify-between px-3 text-xs text-black">
                      <span className="text-gray-600">Beginner</span>
                      <span className="text-[10px]">▾</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-gray-700">
                    Equipment Used
                  </label>
                  <button
                    className="mt-1 px-4 py-2 rounded-md bg-[#e62433] text-white text-[11px]"
                    type="button"
                    onClick={() => setShowEquipmentModal(true)}
                  >
                    + Add equipment
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="h-40 w-40 md:h-48 md:w-48 rounded-md bg-[#f5eef7] flex flex-col items-center justify-center text-[11px] text-zinc-500">
                  <div className="mb-2 h-10 w-10 rounded-full bg-white/80" />
                  <span>Upload Video</span>
                </div>
              </div>
            </div>

            {showEquipmentModal && (
              <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60">
                <div className="bg-white rounded-[14px] w-[90%] max-w-sm px-6 py-5 text-black">
                  <h2 className="text-sm font-semibold text-center mb-4">
                    Add Equipment
                  </h2>

                  <div className="space-y-3 text-[11px]">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-gray-700">
                        Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. bar"
                        className="w-full h-8 rounded-md border border-[#dedede] bg-white px-3 text-[11px] text-gray-800 placeholder:text-gray-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-gray-700">
                        Weight
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 40"
                        className="w-full h-8 rounded-md border border-[#dedede] bg-white px-3 text-[11px] text-gray-800 placeholder:text-gray-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-gray-700">
                        Weight unit
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. kgs"
                        className="w-full h-8 rounded-md border border-[#dedede] bg-white px-3 text-[11px] text-gray-800 placeholder:text-gray-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-gray-700">
                        Image
                      </label>
                      <input
                        type="text"
                        placeholder="Choose file"
                        className="w-full h-8 rounded-md border border-[#dedede] bg-white px-3 text-[11px] text-gray-800 placeholder:text-gray-400 outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-5 space-y-2 text-[11px]">
                    <button
                      type="button"
                      className="w-full h-9 rounded-md bg-[#e62433] text-white text-xs font-medium"
                    >
                      Add Equipment
                    </button>
                    <button
                      type="button"
                      className="w-full h-9 rounded-md border border-[#dedede] text-xs text-gray-700 bg-white"
                      onClick={() => setShowEquipmentModal(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
            <div className="mt-6 flex justify-end gap-3 text-[11px]">
              <button className="px-6 py-2 rounded-md border border-[#e62433] text-[#e62433] bg-transparent">
                Back
              </button>
              <button className="px-6 py-2 rounded-md bg-[#e62433] text-white">
                Save
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AddWorkout;
