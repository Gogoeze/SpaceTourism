

 import MS from "../assets/crew/image-mark-shuttleworth.png";

export default function CrewB() {
  return (
    <div className="flex flex-col lg:flex-row items-center gap-8">
 <div className="max-w-xl lg:w-[539px] md:w-[455px] space-y-1  leading-relaxed items-center lg:text-left pr-4">
           <h1 className="font-['Bellefair'] text-2xl font-thin md:text-xl lg:text-xl text-white tracking-widest ">MISSION SPECIALIST</h1>
           <h1 className="font-['Bellefair'] text-xl leading-relaxed  md:text-4xl lg:text-5xl py-3 text-white">MARK SHUTTLEWORTH</h1>
           <p className="font-['Barlow'] mb-4 text-xs md:text-base lg:text-base text-white text-justify text-center lg:tracking-wide md:tracking-wide lg:leading-relaxed lg:text-left md:leading-relaxed">
          Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist.          </p>

         </div>

      <div className="w-[300px] md:w-[400px] lg:w-[539px]">
        <img
          src={MS}
          alt="Douglas Hurley"
          className="w-full h-auto object-contain"
        />
      </div>
    </div>
  );
}