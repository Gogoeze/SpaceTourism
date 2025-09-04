
import React from "react";
 import landscape from "../assets/technology/image-launch-vehicle-landscape.jpg";
 import portrait from "../assets/technology/image-launch-vehicle-portrait.jpg";

const TechnologyA = () => {
  return (
    <div className="my-12 flex flex-col md:flex-col justify-between lg:flex-row items-center gap-8">
      {/* Mobile Image */}
      <div className="block lg:hidden w-screen flex justify-center">
        <img
          src={landscape}
          alt="Space Capsule Landscape"
          className="w-full max-w-md h-auto object-contain"
        />
      </div>

      {/* Text Section */}
      <div className="max-w-xl lg:w-[539px] md:w-[455px] space-y-1 leading-relaxed items-center lg:text-left px-4">
     <h1 className="font-['Bellefair'] text-2xl font-thin md:text-xl lg:text-xl text-white tracking-widest ">THE TERMINOLOGY...</h1>
     <h1 className="font-['Bellefair'] text-xl leading-relaxed  md:text-4xl lg:text-5xl py-3 text-white">LAUNCH VEHICLE</h1>
     <p className="font-['Barlow'] mb-4 text-xs md:text-base lg:text-base text-white text-justify text-center lg:tracking-wide md:tracking-wide lg:leading-relaxed lg:text-left md:leading-relaxed">
       A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation.
       Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!
     </p>

   </div>

      {/* Desktop Image */}
      <div className="hidden lg:block">
        <img
          src={portrait}
          alt="Space Capsule Portrait"
          className="w-[600px] h-[600px] object-contain"
        />
      </div>
    </div>
  );
};

export default TechnologyA;
