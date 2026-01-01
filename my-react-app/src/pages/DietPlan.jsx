import React from "react";
import { Sidebar, Navbar } from "../imports";

const dietItems = [
  {
    id: 1,
    name: "Meat",
    meal: "Breakfast",
    calories: "Receiving",
    priority: "08:00 AM",
    carbs: "20 gm",
    image: "/meat.png",
  },
  {
    id: 2,
    name: "Burger",
    meal: "Lunch",
    calories: "Receiving",
    priority: "01:00 AM",
    carbs: "30 gm",
    image: "/burger.png",
  },
  {
    id: 3,
    name: "Buritto",
    meal: "Dinner",
    calories: "Receiving",
    priority: "01:00 PM",
    carbs: "10 gm",
    image: "/buritto.png",
  },
  {
    id: 4,
    name: "Ice Cream",
    meal: "Lunch",
    calories: "Receiving",
    priority: "01:00 AM",
    carbs: "90 gm",
    image: "/icecream.png",
  },
  {
    id: 5,
    name: "Pizza Slice",
    meal: "Brunch",
    calories: "Receiving",
    priority: "11:00 AM",
    carbs: "50 gm",
    image: "/pizza.png",
  },
  {
    id: 6,
    name: "Cookies",
    meal: "Break Fast",
    calories: "Receiving",
    priority: "08:00 AM",
    carbs: "30 gm",
    image: "/cookies.png",
  },
  {
    id: 7,
    name: "Fries",
    meal: "Lunch",
    calories: "Receiving",
    priority: "01:00 AM",
    carbs: "90 gm",
    image: "/fries.png",
  },
  {
    id: 8,
    name: "Egg & Bacon",
    meal: "Dinner",
    calories: "Receiving",
    priority: "10:00 PM",
    carbs: "70 gm",
    image: "/eggandbecon.png",
  },
  {
    id: 9,
    name: "Cupcake",
    meal: "Break Fast",
    calories: "Receiving",
    priority: "08:00 AM",
    carbs: "40 gm",
    image: "/cupcake.png",
  },
  {
    id: 10,
    name: "Taco",
    meal: "Lunch",
    calories: "Receiving",
    priority: "01:00 AM",
    carbs: "80 gm",
    image: "/taco.png",
  },
];

const DietPlan = () => {
  return (
    <div className="min-h-screen bg-[#1f1f1f] text-white">
      <Sidebar />

      <main className="bg-[#2a2a2a] ml-56 min-h-screen pb-10">
        <Navbar />

        <section className="mt-6 mx-8">
          <h2 className="text-lg font-semibold mb-3">Diet Plan</h2>

          <div className="rounded-md">
            <div className="grid grid-cols-[2.2fr,1.3fr,1.1fr,1.4fr,1.1fr] text-[11px] text-zinc-300 px-4 pb-2">
              <span className="font-semibold">Food</span>
              <span className="font-semibold">Meal</span>
              <span className="font-semibold">Calories</span>
              <span className="font-semibold">Priorities</span>
              <span className="font-semibold">Carbs</span>
            </div>

            <div className="space-y-2">
              {dietItems.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[2.2fr,1.3fr,1.1fr,1.4fr,1.1fr] items-center bg-white rounded-md px-4 py-2 text-[11px] text-gray-800 shadow-[0_1px_3px_rgba(0,0,0,0.12)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-7 w-7 rounded-full bg-[#f2f2f2] border border-[#e0e0e0] flex items-center justify-center overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-5 w-5 object-contain"
                      />
                    </div>
                    <span className="text-[11px] font-medium text-gray-900">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-[11px] text-gray-700">{item.meal}</span>
                  <span className="text-[11px] text-gray-700">
                    {item.calories}
                  </span>
                  <span className="text-[11px] text-gray-700">
                    {item.priority}
                  </span>
                  <span className="text-[11px] text-gray-700">
                    {item.carbs}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DietPlan;
