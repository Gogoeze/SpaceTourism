import { useState } from "react";
import Logo from "../assets/Logo.png";
import Line from "../assets/line.png";
import Navbar from "./Navbar";

export default function TopSection({ setPage, page }) {
  return (
    <div className="flex items-center justify-between p-4 pt-8 gap-4">
      <img className="w-12 h-12 sm:w-12 sm:h-12" src={Logo} alt="Logo" />
      <img className="hidden lg:block w-[560px] z-10" src={Line} alt="Line" />
      {/* Pass props down */}
      <Navbar setPage={setPage} page={page} />
    </div>
  );
}
