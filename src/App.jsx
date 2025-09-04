// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { useState } from 'react'
// import Home from './pages/Home'
// import DestinationA from './pages/DestinationA'
// import DestinationB from './pages/DestinationB'
// import DestinationC from './pages/DestinationC'
// import DestinationD from './pages/DestinationD'
// import CrewA from './pages/CrewA'
// import TechnologyA from './pages/TechnologyA'
// import TechnologyB from './pages/TechnologyB'
// import TechnologyC from './pages/TechnologyC'


// import './App.css'

// function App() {

//   return (
//     <>
    {/* // <Router> */}
      {/* // <Routes> */}
        {/* <Route path="/" element={<Home />} /> */}
        {/* <Route path="/destinationA" element={<DestinationA />} /> */}
        {/* <Route path="/destinationB" element={<DestinationB />} /> */}
        {/* <Route path="/crew" element={<Crew />} />
        <Route path="/technology" element={<Technology />} /> */}
        {/* <Route path="*" element={<NotFound />} /> */}

      {/* <Home/> */}
      {/* <DestinationA/> */}
      {/* <DestinationB/> */}
      {/* <DestinationC/> */}
      {/* <DestinationD/> */}
      {/* <CrewA/> */}
      {/* <TechnologyA/> */}
      {/* <TechnologyB/> */}
      {/* <TechnologyC/> */}
    {/* // </Routes> */}
    {/* // </Router> */}
    {/* </>
  )
}

export default App */}


import { useState } from "react";
import TopSection from "./components/TopSection";

import Home from "./pages/Home";
import DestinationPage from "./pages/DestinationPage";
import CrewPage from "./pages/CrewPage";
import TechnologyPage from "./pages/TechnologyPage";

const PAGE_BG = {
  home: "bg-hero",             
  destination: "bg-destination",
  crew: "bg-crew",
  technology: "bg-technology",
};

export default function App() {
  const [page, setPage] = useState("home");
  const bgClass = PAGE_BG[page] ?? PAGE_BG.home;

  return (
    <div className={`min-h-dvh min-h-screen w-screen ${bgClass} bg-cover bg-center bg-no-repeat overflow-x-hidden`}>
      <TopSection page={page} setPage={setPage} />

      <main>
        {page === "home" && <Home />}
        {page === "destination" && <DestinationPage />}
        {page === "crew" && <CrewPage />}
        {page === "technology" && <TechnologyPage />}
      </main>
    </div>
  );
}

