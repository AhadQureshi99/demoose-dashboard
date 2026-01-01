import React, { useState } from "react";
import { Sidebar, Navbar } from "../imports";

const mockUsers = [
  {
    id: 1,
    registeredOn: "July 23, 2023",
    name: "John",
    gender: "Female",
    email: "john@gmail.com",
  },
  {
    id: 2,
    registeredOn: "Aug 5, 2023",
    name: "Selena",
    gender: "Female",
    email: "john2@gmail.com",
  },
];

const Home = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  const handleRowClick = (user) => {
    setSelectedUser({
      ...user,
      avatar: "/user.png",
      dateOfBirth: "23-23-2020",
      weight: "50 Kgs",
      height: "176 cms",
      genderDetail: "Male",
      registeredOnFull: "Friday, July 26, 2023",
      phone: "+78405057379",
    });
  };

  const closeModal = () => setSelectedUser(null);

  return (
    <div className="min-h-screen bg-[#1f1f1f] text-white relative">
      <Sidebar />

      <main className="bg-[#2a2a2a] ml-56 min-h-screen">
        <Navbar />

        <section className="bg-[#111111] rounded-md overflow-hidden shadow-md mt-6 mx-8">
          <div className="flex items-center justify-between px-6 py-3 border-b border-zinc-800">
            <h2 className="text-sm font-semibold">User Information</h2>

            <div className="flex items-center gap-2 bg-[#1c1c1c] border border-zinc-700 rounded-md px-3 py-1 text-xs text-zinc-400">
              <span className="text-sm">🔍</span>
              <input
                type="text"
                placeholder="Ex: type by name"
                className="bg-transparent outline-none text-xs text-zinc-200 placeholder:text-zinc-500"
              />
            </div>
          </div>

          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-white text-black">
                <th className="px-6 py-2 font-semibold">SL</th>
                <th className="px-6 py-2 font-semibold">REGISTERED ON</th>
                <th className="px-6 py-2 font-semibold">NAME</th>
                <th className="px-6 py-2 font-semibold">GENDER</th>
                <th className="px-6 py-2 font-semibold">EMAIL</th>
                <th className="px-6 py-2 font-semibold text-center">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map((user, index) => (
                <tr
                  key={user.id}
                  onClick={() => handleRowClick(user)}
                  className="border-t border-zinc-800 text-zinc-100 cursor-pointer hover:bg-zinc-900/60"
                >
                  <td className="px-6 py-3">{index + 1}</td>
                  <td className="px-6 py-3">{user.registeredOn}</td>
                  <td className="px-6 py-3">{user.name}</td>
                  <td className="px-6 py-3">{user.gender}</td>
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
        </section>

        {selectedUser && (
          <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/60">
            <div className="bg-[#fefaf7] rounded-[14px] shadow-2xl w-[90%] max-w-xl px-10 py-7 text-black">
              <div className="mb-7">
                <h2 className="text-center text-[15px] font-semibold tracking-wide">
                  User Information
                </h2>
                <div className="mt-3 h-px w-full bg-[#e5e1db]" />
              </div>

              <div className="flex justify-between gap-10 mb-6">
                <div className="flex flex-col items-start text-xs text-gray-700">
                  <div className="h-16 w-16 rounded-full overflow-hidden mb-3 border border-gray-200">
                    <img
                      src={selectedUser.avatar}
                      alt={selectedUser.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="font-bold text-[11px] uppercase tracking-[0.16em]">
                    JOHN WILLSON
                  </p>
                  <p className="text-[11px] text-gray-500">
                    {selectedUser.email}
                  </p>
                  <p className="text-[11px] text-gray-500">
                    {selectedUser.phone}
                  </p>
                </div>

                <div className="flex-1 grid grid-cols-2 gap-x-10 gap-y-2 text-[11px] text-gray-700">
                  <div>
                    <p className="font-bold">DATE OF BIRTH</p>
                    <p className="text-gray-500">{selectedUser.dateOfBirth}</p>
                  </div>
                  <div>
                    <p className="font-bold">REGISTERED ON</p>
                    <p className="text-gray-500">
                      {selectedUser.registeredOnFull}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold">WEIGHT</p>
                    <p className="text-gray-500">{selectedUser.weight}</p>
                  </div>
                  <div>
                    <p className="font-bold">HEIGHT</p>
                    <p className="text-gray-500">{selectedUser.height}</p>
                  </div>
                  <div>
                    <p className="font-bold">GENDER</p>
                    <p className="text-gray-500">{selectedUser.genderDetail}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-6 pt-4 border-t border-[#f3f3f3] text-[11px]">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 h-10 border border-[#e62433] rounded-lg text-[#e62433] hover:bg-red-50"
                >
                  Back
                </button>
                <button
                  type="button"
                  className="flex-1 h-10 bg-[#e62433] text-white rounded-lg hover:bg-[#c71f2b]"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
