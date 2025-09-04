
import Moon from "../assets/destination/image-moon.png";
import Line from "../assets/line.png";

export default function DestinationA({ setActive }) {
  return (
    <>
      {/* Left: Image */}
        <div className="w-[455px] pr-4">
    <img  className="w-40 h-40 ml-38 lg:ml-2 md:ml-4 md:text-center md:w-96 md:h-96 lg:w-[480px] lg:h-[480px] lg:mt-0 md:my-4 lg:my-4" 
        src={Moon} />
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
        <h1 className="font-['Bellefair'] text-6xl md:text-9xl py-8 text-white">MOON</h1>
        <p className="font-['Barlow'] mb-4 text-xs md:text-base text-white">
          See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.
        </p>

        <img className="w-70 lg:w-96 md:w-96 lg:py-8" src={Line} alt="divider" />

        <div className="flex flex-col sm:flex-row justify-between mt-4">
          <div className="text-center sm:text-left">
            <p className="text-white text-xs font-['Barlow_Condensed']">AVG. DISTANCE</p>
            <h1 className="text-white text-2xl font-['Bellefair']">384,400 KM</h1>
          </div>
          <div className="text-center sm:text-left mt-8 sm:mt-0">
            <p className="text-white text-xs font-['Barlow_Condensed']">EST. TRAVEL TIME</p>
            <h1 className="text-white text-2xl font-['Bellefair']">3 DAYS</h1>
          </div>
        </div>
      </div>
    </>
  );
}
