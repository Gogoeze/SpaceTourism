import React from "react";
import Logo from "../assets/Logo.png";
import Line from "../assets/line.png";
import Explore from "../assets/explore.png";
import TopSection from "../components/TopSection";


const Home = () => {
  return (
    <div className="min-h-screen w-screen bg-hero bg-cover bg-center bg-no-repeat overflow-x-hidden">
       {/* <TopSection/> */}

      <div className="p-24 flex flex-col md:flex-col lg:flex-row justify-between items-center gap-8">
    
        <div className="max-w-xl space-y-1 tracking-wide leading-relaxed lg:text-left">
          <p className="font-['Barlow_Condensed'] font-light text-center text-white text-xs md:text-base lg:text-base tracking-widest">
            SO, YOU WANT TO TRAVEL TO
          </p>

          <h1 className="font-['Bellefair'] text-6xl text-center md:text-9xl lg:text-9xl py-4 text-white">SPACE</h1>

          <p className="font-['Barlow'] text-xs md:text-base lg:text-base text-white text-justify text-center lg:text-left ">
            Let’s face it; if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the edge of it.
            Well sit back, and relax because we’ll give you a truly out of this
            world experience!
          </p>
        </div>

        {/* <div className="w-72 h-72 bg-contain bg-Logo bg-no-repeat bg-center"></div> */}
        <img   className="w-36 h-36 md:w-72 md:h-72 lg:w-72 lg:h-72 lg:mt-0 md:my-4 lg:my-4" 
        src={Explore} />
        </div>
    </div>
  );
};

export default Home;


