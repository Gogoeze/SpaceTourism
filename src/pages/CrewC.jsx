
 import VG from "../assets/crew/image-victor-glover.png";

export default function CrewC() {
  return (
    <div className="flex flex-col lg:flex-row items-center gap-8">
      <div className="max-w-xl lg:w-[539px] md:w-[455px] space-y-1  leading-relaxed items-center lg:text-left pr-4">
          <h1 className="font-['Bellefair'] text-2xl font-thin md:text-xl lg:text-xl text-white tracking-widest ">PILOT</h1>
          <h1 className="font-['Bellefair'] text-xl leading-relaxed  md:text-4xl lg:text-5xl py-3 text-white">VICTOR GLOVER</h1>
          <p className="font-['Barlow'] mb-4 text-xs md:text-base lg:text-base text-white text-justify text-center lg:tracking-wide md:tracking-wide lg:leading-relaxed lg:text-left md:leading-relaxed">
           Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18.He was a crew member of Expedition 64, and served as a station systems flight engineer.           </p>

        </div> 

      <div className="w-[300px] md:w-[400px] lg:w-[539px]">
        <img
          src={VG}
          alt="Douglas Hurley"
          className="w-full h-auto object-contain"
        />
      </div>
    </div>
  );
}