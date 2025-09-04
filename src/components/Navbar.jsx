import { useState } from "react";
import Menu from "../assets/menu.svg";
import X from "../assets/Group.svg";

export default function Navbar({ setPage, page }) {
  const [isOpen, setIsOpen] = useState(false);

  const baseLink =
    "text-white text-sm font-['Barlow_Condensed'] font-bold cursor-pointer";
  const active = "opacity-100 border-b border-white/50 pb-1";
  const inactive = "opacity-80 hover:opacity-100";

  return (
    <nav
      className={`w-full h-20 lg:bg-white/10 md:bg-white/10 px-8 py-7 flex justify-between items-center relative 
      ${isOpen ? "" : "md:backdrop-blur-[80px] lg:backdrop-blur-[80px]"}`}
    >
      {/* Desktop Links */}
      <div className="hidden md:flex gap-8 items-center">
        <button
          onClick={() => setPage("home")}
          className={`${baseLink} ${page === "home" ? active : inactive}`}
        >
          00 <span className="font-normal">Home</span>
        </button>
        <button
          onClick={() => setPage("destination")}
          className={`${baseLink} ${page === "destination" ? active : inactive}`}
        >
          01 <span className="font-normal">Destination</span>
        </button>
        <button
          onClick={() => setPage("crew")}
          className={`${baseLink} ${page === "crew" ? active : inactive}`}
        >
          02 <span className="font-normal">Crew</span>
        </button>
        <button
          onClick={() => setPage("technology")}
          className={`${baseLink} ${page === "technology" ? active : inactive}`}
        >
          03 <span className="font-normal">Technology</span>
        </button>
      </div>

      {/* Mobile Hamburger */}
      {!isOpen && (
        <button className="md:hidden text-white" onClick={() => setIsOpen(true)}>
          <img src={Menu} alt="Open menu" className="w-5 h-5" />
        </button>
      )}

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-0 right-0 h-screen w-2/3 bg-black/90 flex flex-col items-start p-6 gap-6 transition-all duration-300 md:hidden">
          <button className="self-end text-white" onClick={() => setIsOpen(false)}>
            <img src={X} alt="Close menu" className="w-7 h-7" />
          </button>

          <button
            onClick={() => {
              setPage("home");
              setIsOpen(false);
            }}
            className={`${baseLink} ${page === "home" ? active : inactive}`}
          >
            00 <span className="font-normal">Home</span>
          </button>
          <button
            onClick={() => {
              setPage("destination");
              setIsOpen(false);
            }}
            className={`${baseLink} ${page === "destination" ? active : inactive}`}
          >
            01 <span className="font-normal">Destination</span>
          </button>
          <button
            onClick={() => {
              setPage("crew");
              setIsOpen(false);
            }}
            className={`${baseLink} ${page === "crew" ? active : inactive}`}
          >
            02 <span className="font-normal">Crew</span>
          </button>
          <button
            onClick={() => {
              setPage("technology");
              setIsOpen(false);
            }}
            className={`${baseLink} ${page === "technology" ? active : inactive}`}
          >
            03 <span className="font-normal">Technology</span>
          </button>
        </div>
      )}
    </nav>
  );
}
