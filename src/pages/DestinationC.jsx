

import Europa from "../assets/destination/image-europa.png";
import Line from "../assets/line.png";

export default function DestinationD({ setActive }) {
  return (
    <>
      {/* Left: Image */}
      <div className="w-[455px] pr-4">
     <img  className="w-40 h-40 ml-38 lg:ml-2 md:ml-4 md:text-center md:w-96 md:h-96 lg:w-[480px] lg:h-[480px] lg:mt-0 md:my-4 lg:my-4" 
         src={Europa} />
         </div>

      {/* Right: Text */}
      <div className="max-w-xl lg:w-[455px] space-y-1 tracking-wide leading-relaxed lg:text-left pr-4">
        {/* 👇 Navigation buttons */}
        <div className="flex justify-between w-72">
          <button
            onClick={() => setActive("A")}
            className="text-white text-xs font-['Barlow_Condensed'] tracking-widest hover:underline"
          >
            Moon
          </button>
          <button
            onClick={() => setActive("B")}
            className="text-white text-xs font-['Barlow_Condensed'] tracking-widest hover:underline"
          >
            Mars
          </button>
          <button
            onClick={() => setActive("C")}
            className="text-white text-xs font-['Barlow_Condensed'] tracking-widest hover:underline"
          >
            Europa
          </button>
          <button
            onClick={() => setActive("D")}
            className="text-white text-xs font-['Barlow_Condensed'] tracking-widest hover:underline"
          >
            Titan
          </button>
        </div>

        {/* Destination details */}
       <h1 className="font-['Bellefair'] text-6xl text-center md:text-7xl lg:text-8xl py-8 text-white">EUROPA</h1>

           <p className="font-['Barlow'] mb-4 text-xs md:text-base lg:text-base text-white text-justify text-center lg:tracking-wide md:tracking-wide lg:leading-relaxed lg:text-left md:leading-relaxed">
             The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.          </p>

           <img className="w-72 lg:w-96 md:w-96 lg:py-8 md:py-8 " src={Line} />

           <div className="flex flex-col sm:flex-row justify-between mt-4">
             <div className="text-center sm:text-left">
                 <p className="text-white text-xs font-['Barlow_Condensed'] font-thin tracking-wide leading-relaxed">AVG. DISTANCE</p>
                 <h1 className="text-white text-2xl font-['Bellefair'] tracking-wide leading-relaxed">628 MLI. KM</h1>
             </div>
             <div className="text-center sm:text-left mt-8 sm:mt-0">
                 <p className="text-white text-xs font-['Barlow_Condensed'] font-thin tracking-wide leading-relaxed">EST. TRAVEL TIME</p>
                 <h1 className="text-white text-2xl font-['Bellefair'] tracking-wide leading-relaxed">3 YEARS</h1>
             </div>
           </div>
      </div>
    </>
  );
}
