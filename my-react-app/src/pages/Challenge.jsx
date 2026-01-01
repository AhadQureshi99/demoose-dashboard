import React from "react";
import { FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { Sidebar, Navbar } from "../imports";

const challengeUsers = [
  {
    id: 1,
    registeredOn: "July 23, 2023",
    name: "John",
    gender: "Female",
    photoStatus: "Submitted",
    photoStatusColor: "text-[#00c853]",
    email: "john@gmail.com",
  },
  {
    id: 2,
    registeredOn: "Aug 5, 2023",
    name: "Selena",
    gender: "Female",
    photoStatus: "Week 1 Pending",
    photoStatusColor: "text-[#ff5252]",
    email: "john2@gmail.com",
  },
];

const Challenge = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#1f1f1f] text-white">
      <Sidebar />

      <main className="bg-[#2a2a2a] ml-56 min-h-screen">
        <Navbar />

        <h1 className="mt-6 mx-8 text-base font-semibold">Test</h1>

        <section className="mt-4 mx-8">
          <div className="bg-black rounded-md overflow-hidden shadow-md">
            <div className="flex items-center justify-between px-6 py-3 border-b border-zinc-800">
              <h2 className="text-sm font-semibold">User Information</h2>
              <div className="flex items-center gap-2 bg-[#3a3a3a] border border-zinc-600 rounded-lg px-8 py-2 text-[11px] text-zinc-300">
                <FiSearch className="text-xs text-zinc-400" />
                <span className="text-xs text-zinc-400">Ex: type by name</span>
              </div>
            </div>

            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-white text-black">
                  <th className="px-6 py-2 font-semibold">SL</th>
                  <th className="px-6 py-2 font-semibold">REGISTERED ON</th>
                  <th className="px-6 py-2 font-semibold">NAME</th>
                  <th className="px-6 py-2 font-semibold">GENDER</th>
                  <th className="px-6 py-2 font-semibold">PHOTO STAT</th>
                  <th className="px-6 py-2 font-semibold">EMAIL</th>
                  <th className="px-6 py-2 font-semibold text-center">
                    ACTIONS
                  </th>
                </tr>
              </thead>
              <tbody>
                {challengeUsers.map((user, index) => (
                  <tr
                    key={user.id}
                    className="border-t border-zinc-800 text-zinc-100 hover:bg-zinc-900/60 cursor-pointer"
                    onClick={() => navigate(`/challenge/${user.id}`)}
                  >
                    <td className="px-6 py-3">{index + 1}</td>
                    <td className="px-6 py-3 whitespace-nowrap">
                      {user.registeredOn}
                    </td>
                    <td className="px-6 py-3">{user.name}</td>
                    <td className="px-6 py-3">{user.gender}</td>
                    <td
                      className={`px-6 py-3 font-semibold ${user.photoStatusColor}`}
                    >
                      {user.photoStatus}
                    </td>
                    <td className="px-6 py-3">{user.email}</td>
                    <td className="px-6 py-3 text-center">
                      <button
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-red-500 text-red-500 text-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        🗑
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Challenge;
