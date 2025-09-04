
import React from "react";
import landscape from "../assets/technology/image-space-capsule-landscape.jpg";
import portrait from "../assets/technology/image-space-capsule-portrait.jpg";

const TechnologyC = () => {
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
      <div className="max-w-xl lg:w-[539px] md:w-[455px] space-y-4 leading-relaxed items-center lg:text-left px-4">
        <h1 className="font-['Bellefair'] text-2xl font-thin md:text-xl lg:text-xl text-white tracking-widest">
          THE TERMINOLOGY...
        </h1>
        <h1 className="font-['Bellefair'] text-xl md:text-4xl lg:text-5xl py-3 text-white">
          SPACE CAPSULE
        </h1>
        <p className="font-['Barlow'] mb-4 text-xs md:text-base lg:text-base text-white text-justify lg:text-left md:leading-relaxed lg:leading-relaxed lg:tracking-wide md:tracking-wide">
          A space capsule is an often-crewed spacecraft that uses a blunt-body
          reentry capsule to reenter the Earth's atmosphere without wings. Our
          capsule is where you'll spend your time during the flight. It includes
          a space gym, cinema, and plenty of other activities to keep you
          entertained.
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

export default TechnologyC;
