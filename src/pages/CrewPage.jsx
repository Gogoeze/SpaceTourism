import { useState } from "react";
import TopSection from "../components/TopSection";
import CrewA from "./CrewA";
import CrewB from "./CrewB";
import CrewC from "./CrewC";
import CrewD from "./CrewD";

export default function CrewPage() {
  const [activeCrew, setActiveCrew] = useState("A");

  return (
    <div className="min-h-screen w-screen bg-crew bg-cover bg-center bg-no-repeat overflow-x-hidden">
      {/* <TopSection /> */}

      {/* Page Heading */}
      <div className="ml-24 pt-4">
        <p className="text-white font-['Barlow'] text-xs lg:text-lg tracking-widest">
          <span className="font-thin">02 </span>MEET YOUR CREW
        </p>
      </div>

      {/* Active Crew */}
      <div className="mx-24 mt-24 flex flex-col lg:flex-row items-center gap-8">
        {activeCrew === "A" && <CrewA />}
        {activeCrew === "B" && <CrewB />}
        {activeCrew === "C" && <CrewC />}
        {activeCrew === "D" && <CrewD />}
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center gap-4 mt-8 mb-16">
        {["A", "B", "C", "D"].map((crew) => (
          <button
            key={crew}
            onClick={() => setActiveCrew(crew)}
            className={`w-3 h-3 rounded-full border-2 transition-colors ${
              activeCrew === crew ? "bg-white" : "bg-white/10"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
