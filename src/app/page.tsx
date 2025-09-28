"use client";

import {
  ArrowBigDownIcon,
  Bot,
  Car,
  Hospital,
  Hotel,
  Menu,
  Search,
  Star,
  X,
} from "lucide-react";
import React, { useState } from "react";
import { Roboto, Inter } from "next/font/google";
import { places } from "../../database/places";
import MapComponent from "../app/components/Map";
import GuideBooklist from "../app/components/Guide";
import AI_Planner from "./components/Gpt";

// Fonts
const roboto = Roboto({
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

function Page() {
  const [placesindx, setplaces] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isGrid, setIsGrid] = useState(false);
  const [display, setIsdisplay] = useState(null);

  // 🔹 Open Guide list (Book Guide)
  const openGuideList = () => {
    setIsGrid(true);
    setIsdisplay(true); // show GuideBooklist
  };

  // 🔹 Open AI Planner
  const openAIPlanner = () => {
    setIsGrid(true);
    setIsdisplay(false); // show AI_Planner
  };

  // 🔹 Toggle hotspots dropdown
  const handlegrid = () => {
    setIsGrid(true);
    setIsdisplay(true);
  };

  return (
    <>
      <div className="h-screen w-full flex overflow-y-hidden">
        {/* Overlay when grid is open */}
        <div
          className={`h-screen w-full fixed top-0 z-[9999] ${
            isGrid ? "opacity-55 block" : "hidden"
          } bg-black opacity-55`}
        ></div>

        {/* Left Panel */}
        <div className="h-screen w-[40%] flex items-center justify-center">
          <div
            className={`${roboto.className} h-[97%] w-[95%] rounded-2xl bg-slate-200 p-1 flex flex-col items-center`}
          >
            {/* Header */}
            <div className="h-15 rounded-t-2xl flex items-center justify-between pr-3 w-full bg-white">
              <div className="h-full w-50 flex items-center justify-center">
                <img src="./logo.png" alt="Logo" />
              </div>
              <div
                className={`${roboto.className} font-bold h-10 w-10 rounded-2xl text-white bg-blue-950 flex items-center justify-center`}
              >
                <h1>M</h1>
              </div>
            </div>

            {/* Search Bar */}
            <div className="h-10 rounded-3xl mt-2 w-96 bg-white flex items-center justify-between px-3">
              <Menu />
              <h1 className="w-full px-2 py-3 outline-none">Search</h1>
              <Search />
            </div>

            {/* Image Section */}
            <div className="bg-white h-60 rounded-4xl w-[93%] mt-2 p-2">
              <img
                src={places[placesindx].img}
                className="h-full w-full object-center rounded-4xl"
                alt={places[placesindx].name}
              />
            </div>

            {/* Place Info */}
            <div className="w-full px-5 py-4">
              <div className="w-full flex flex-col">
                <h2 className="text-3xl font-extrabold text-zinc-600 whitespace-nowrap">
                  {places[placesindx].name}
                </h2>
                <h1 className="scale-75 mt-1 -ml-11 w-full flex gap-1">
                  <Star fill="yellow" className="text-yellow-600" /> 4.6
                </h1>
              </div>
              <p
                className={`${inter.className} font-light text-sm capitalize tracking-tight leading-5`}
              >
                {places[placesindx].desc}
              </p>
            </div>

            {/* Icons Section */}
            <div className="h-15 w-[80%] bg-white rounded-2xl flex items-center justify-around p-2">
              {[Car, Bot, Hotel, Hospital].map((Icon, i) => (
                <div
                  key={i}
                  className="h-10 w-10 rounded-2xl flex items-center justify-center text-zinc-500 hover:bg-zinc-800 transition-all hover:text-white bg-slate-200"
                >
                  <Icon />
                </div>
              ))}
            </div>

            {/* Book Guide Button */}
            <div
              onClick={openGuideList}
              className="w-50 rounded-2xl font-bold hover:bg-white hover:border cursor-pointer border-gray-400 h-10 bg-amber-200 p-2 flex items-center justify-center mt-2"
            >
              Book Guide
            </div>
          </div>
        </div>

        {/* Hotspots Sidebar */}
        <div className="w-96 backdrop-blur-xl overflow-hidden absolute top-6 right-4 rounded-2xl bg-white/60 shadow-lg border border-white/40 z-[999] transition-all duration-300">
          {/* Header */}
          <div
            className={`${roboto.className} flex items-center justify-between px-4 h-12 bg-gradient-to-r from-indigo-500 to-blue-400 text-white rounded-t-2xl font-semibold cursor-pointer`}
            onClick={()=>setIsOpen((prev)=>!prev)}
          >
            <span>Hotspots in Jharkhand</span>
            <ArrowBigDownIcon
              className={`transform transition-transform duration-300 ${
                isOpen ? "rotate-0" : "-rotate-180"
              }`}
            />
          </div>

          {/* Collapsible Body */}
          <div
            className={`transition-all duration-500 ease-in-out ${
              isOpen ? "max-h-96 opacity-100 p-3" : "max-h-0 opacity-0 p-0"
            } overflow-y-auto`}
          >
            <div className="flex flex-col gap-2">
              {places.map((val, index) => (
                <div
                  key={index}
                  className={`${roboto.className} flex items-center gap-3 p-2 rounded-xl bg-white/80 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200 cursor-pointer`}
                  onClick={() => setplaces(index)}
                >
                  <img
                    src={val.img}
                    alt={val.name}
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-gray-800">
                      {val.name}
                    </span>
                    {val.desc && (
                      <span className="text-xs text-gray-500 line-clamp-2">
                        {val.desc}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Map */}
        <MapComponent placesindx={placesindx} setplaces={setplaces} />

        {/* Eco Planner Button */}
        <div
          onClick={openAIPlanner}
          className="h-13 p-2 flex items-center justify-center border bg-white absolute bottom-3 rounded-2xl right-3 z-[9999]"
        >
          <div className="w-40">
            <img
              src="./Eco-planner.png"
              className="h-full w-full object-cover"
              alt="Eco Planner"
            />
          </div>
        </div>
      </div>

      {/* Bottom Sliding Panel */}
      <div
        className={`min-h-screen fixed ${
          isGrid ? "top-[9%]" : "top-[100%]"
        } transition-all duration-150 z-[9999] w-full bg-white`}
      >
        <div className="h-screen w-full overflow-auto">
          <button
            onClick={() => setIsGrid((prev) => !prev)}
            className="p-2 hover:bg-gray-200 absolute right-6 top-6 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>

          {/* Conditional Render */}
          {display ? <GuideBooklist /> : <AI_Planner />}
        </div>
      </div>
    </>
  );
}

export default Page;
