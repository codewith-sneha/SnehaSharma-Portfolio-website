import React, { useState } from "react";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import ScrollToTop from "react-scroll-to-top";
import Menu from "./Menu";
import Home from "./Home";
import About from "./About";
import Project from "./Project";
import Education from "./Education";
import Techstack from "./Techstack";
import Contact from "./Contact";
import { Fade } from "react-reveal";
import MobileNav from "./MobileNav";

export default function Sidebar() {
  const [toggle, settoggle] = useState(false);

  const handletoggle = () => {
    settoggle(!toggle);
  };

  return (
    <div className="flex w-full min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`transition-[width] duration-300 ease-in-out sidebar bg-gray-300 sticky top-0 h-[100vh] z-10
          ${toggle
            ? " w-[260px] "
            : " w-[70px] "}
        `}
      >
        <div>
          <p
            onClick={handletoggle}
            className="flex justify-end text-4xl p-4 cursor-pointer"
          >
            {toggle ? <IoIosArrowBack /> : <IoIosArrowForward />}
          </p>
        </div>
        <Menu toggle={toggle} />
        
      </div>
      
      {/* Main Content Area */}
      <div className="flex-grow p-8 overflow-y-auto">
        <Home />
        <About toggle={toggle} />
        <Education/>
        <Techstack/>
        <Project/>
        <Contact/>
        <Fade up>
        <footer className="text-2xl capitalize text-gray-800 text-center w-full pt-4">made with sneha sharma &copy; 2024</footer>
        </Fade>
        <ScrollToTop smooth 
        color="white"
        style={{backgroundColor:"gray",borderRadius:"50%", textAlign:"center", display:"flex" , justifyContent:"center", alignContent:"center" , margin:"auto", padding:"7px" }}
        />
      </div>
    </div>
  );
}
