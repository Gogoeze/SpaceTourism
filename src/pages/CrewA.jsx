
import DH from "../assets/crew/image-douglas-hurley.png";

export default function CrewA() {
  return (
    <div className="flex flex-col lg:flex-row items-center gap-8">
      <div className="max-w-xl lg:w-[539px] md:w-[455px] space-y-1 pr-4 text-center lg:text-left">
        <h1 className="font-['Bellefair'] text-2xl font-thin text-white tracking-widest">
          COMMANDER
        </h1>
        <h1 className="font-['Bellefair'] text-4xl lg:text-5xl py-3 text-white">
          DOUGLAS HURLEY
        </h1>
        <p className="font-['Barlow'] text-sm md:text-base lg:text-lg text-white leading-relaxed">
          Douglas Gerald Hurley is an American engineer, former Marine Corps
          pilot and former NASA astronaut. He launched into space for the third
          time as commander of Crew Dragon Demo-2.
        </p>
      </div>

      <div className="w-[300px] md:w-[400px] lg:w-[539px]">
        <img
          src={DH}
          alt="Douglas Hurley"
          className="w-full h-auto object-contain"
        />
      </div>
    </div>
  );
}
