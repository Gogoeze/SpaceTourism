
import { useState } from "react";
import TopSection from "../components/TopSection";
import DestinationA from "./DestinationA";
import DestinationB from "./DestinationB";
import DestinationC from "./DestinationC";
import DestinationD from "./DestinationD";

export default function DestinationPage() {
  const [active, setActive] = useState("A"); // default: Moon

  return (
    <div className="min-h-screen w-screen bg-destination bg-cover bg-center bg-no-repeat overflow-x-hidden">
      {/* <TopSection /> */}

      {/* Heading */}
      <div className="ml-24 pt-4">
        <p className="text-white font-['Barlow'] text-xs lg:text-lg tracking-widest">
          <span className="font-thin">01 </span>PICK YOUR DESTINATION
        </p>
      </div>

      {/* Active Destination */}
      <div className="mx-24 mt-24 flex flex-col lg:flex-row items-center gap-8">
        {active === "A" && <DestinationA setActive={setActive} />}
        {active === "B" && <DestinationB setActive={setActive} />}
        {active === "C" && <DestinationC setActive={setActive} />}
        {active === "D" && <DestinationD setActive={setActive} />}
      </div>
    </div>
  );
}
