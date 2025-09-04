
 import AA from "../assets/crew/image-anousheh-ansari.png";

export default function CrewA() {
  return (
    <div className="flex flex-col lg:flex-row items-center gap-8">
      <div className="max-w-xl lg:w-[539px] md:w-[455px] space-y-1  leading-relaxed items-center lg:text-left pr-4">
           <h1 className="font-['Bellefair'] text-2xl font-thin md:text-xl lg:text-xl text-white tracking-widest ">FLIGHT ENGINEER</h1>
           <h1 className="font-['Bellefair'] text-xl leading-relaxed  md:text-4xl lg:text-5xl py-3 text-white">ANOUSHEH ANSARI</h1>
           <p className="font-['Barlow'] mb-4 text-xs md:text-base lg:text-base text-white text-justify text-center lg:tracking-wide md:tracking-wide lg:leading-relaxed lg:text-left md:leading-relaxed">
 Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space.           </p>

         </div> 

      <div className="w-[300px] md:w-[400px] lg:w-[539px]">
        <img
          src={AA}
          alt="Douglas Hurley"
          className="w-full h-auto object-contain"
        />
      </div>
    </div>
  );
}