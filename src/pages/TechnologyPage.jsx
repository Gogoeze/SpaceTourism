import { useState } from "react";
import TopSection from "../components/TopSection";
import TechnologyA from "./TechnologyA";
import TechnologyB from "./TechnologyB";
import TechnologyC from "./TechnologyC";

export default function TechnologyPage() {
  const [activeTech, setActiveTech] = useState("A");

  const renderTech = () => {
    switch (activeTech) {
      case "A":
        return <TechnologyA />;
      case "B":
        return <TechnologyB />;
      case "C":
        return <TechnologyC />;
      default:
        return <TechnologyA />;
    }
  };

  return (
    <div className="min-h-screen w-screen bg-technology bg-cover bg-center bg-no-repeat overflow-x-hidden">
      {/* <TopSection /> */}

      <div className="lg:ml-24 pt-4">
        <p className="text-white font-['Barlow'] font-extralight text-xs lg:text-lg md:text-lg tracking-widest pl-2">
          <span className="font-thin">03 </span>SPACE LAUNCH 101
        </p>
      </div>

      <div className="flex flex-col items-center lg:flex-row lg:items-start lg:mx-24 lg:mt-12 gap-8">
        {/* Navigation Dots/Buttons */}
        <div className="flex lg:flex-col md:flex-row gap-4 lg:gap-6 md:gap-6 items-center">
          <button
            onClick={() => setActiveTech("A")}
            className={`w-14 h-14 lg:w-20 lg:h-20 border-2 rounded-full flex items-center justify-center font-['Bellefair'] text-xl transition-colors duration-300 ${
              activeTech === "A"
                ? "bg-white text-black border-white"
                : "border-white text-white hover:bg-white hover:text-black"
            }`}
          >
            1
          </button>
          <button
            onClick={() => setActiveTech("B")}
            className={`w-14 h-14 lg:w-20 lg:h-20 border-2 rounded-full flex items-center justify-center font-['Bellefair'] text-xl transition-colors duration-300 ${
              activeTech === "B"
                ? "bg-white text-black border-white"
                : "border-white text-white hover:bg-white hover:text-black"
            }`}
          >
            2
          </button>
          <button
            onClick={() => setActiveTech("C")}
            className={`w-14 h-14 lg:w-20 lg:h-20 border-2 rounded-full flex items-center justify-center font-['Bellefair'] text-xl transition-colors duration-300 ${
              activeTech === "C"
                ? "bg-white text-black border-white"
                : "border-white text-white hover:bg-white hover:text-black"
            }`}
          >
            3
          </button>
        </div>

        {/* Active Technology Page */}
        <div className="flex-1">{renderTech()}</div>
      </div>
    </div>
  );
}
