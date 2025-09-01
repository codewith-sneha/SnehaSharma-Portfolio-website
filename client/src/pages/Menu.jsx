import React from "react";
import { FcHome , FcAbout } from "react-icons/fc";
import { Link, Button, Element, Events, animateScroll as scroll, scrollSpy } from 'react-scroll';
import { FcGraduationCap , FcCommandLine, FcContacts , FcSelfServiceKiosk } from "react-icons/fc";
import { Zoom , Fade, Slide } from "react-reveal";
import profile from "../assets/profile-pic.jpeg";

export default function Menu({ toggle }) {
  return (
    <div>
      <div className="flex flex-col gap-2">
        {toggle ? (
          <>
          <Zoom>
            <div className="flex justify-center m-auto ">
<img src={profile} alt="image" className="rounded-full h-[170px] w-[170px] border-4 border-gray-700" />
            </div>
            </Zoom>
            <Slide left>
            <div className="nav flex flex-col justify-start m-5 mx-auto gap-6 text-xl poppins ">
<div className="nav-link flex items-center gap-2 cursor-pointer font-medium hover:text-blue-700">
<FcHome className="text-3xl"/>
<Link 
      activeClass="active" 
      to="home" 
      spy={true} 
      smooth={true} 
      offset={-100} 
      duration={200} 
    >
      Home
    </Link>
</div>
<div className="hover:text-blue-700 font-medium nav-link flex items-center gap-2 cursor-pointer">
<FcAbout className="text-3xl"/>
<Link 
      activeClass="active" 
      to="about" 
      spy={true} 
      smooth={true} 
      offset={-100} 
      duration={200} 
    >
      About
    </Link>
</div>
<div className="hover:text-blue-700 font-medium nav-link flex items-center gap-2 cursor-pointer">
<FcGraduationCap className="text-3xl"/>
<Link 
      activeClass="active" 
      to="education" 
      spy={true} 
      smooth={true} 
      offset={-100} 
      duration={200} 
    >
      Education
    </Link>
</div>
<div className="hover:text-blue-700 font-medium nav-link flex items-center gap-2 cursor-pointer">
<FcCommandLine className="text-3xl"/>

<Link 
      activeClass="active" 
      to="techStack" 
      spy={true} 
      smooth={true} 
      offset={-100} 
      duration={200} 
    >
      Technology Stack
    </Link>
</div>
<div className="hover:text-blue-700 font-medium nav-link flex items-center gap-2 cursor-pointer">
<FcSelfServiceKiosk className="text-3xl"/>
<Link 
      activeClass="active" 
      to="projects" 
      spy={true} 
      smooth={true} 
      offset={-100} 
      duration={200} 
    >
      Projects
    </Link>

</div>
<div className="hover:text-blue-700 font-medium nav-link flex items-center gap-2 cursor-pointer">
< FcContacts className="text-3xl"/>
<Link 
      activeClass="active" 
      to="contact" 
      spy={true} 
      smooth={true} 
      offset={-100} 
      duration={200} 
    >
      Contact
    </Link>

</div>
            </div>
            </Slide>
          </>
        ) : (
          <div>
                 <div className="nav flex flex-col justify-center items-center m-auto my-5 gap-10 text-3xl poppins">
<div className="nav-link flex items-center gap-2 cursor-pointer">
<Link 
      activeClass="active" 
      to="home" 
      spy={true} 
      smooth={true} 
      offset={-100} 
      duration={200} 
    >
      <FcHome title="Home"/>
    </Link>

</div>
<div className="nav-link flex items-center gap-2 cursor-pointer">
<Link 
      activeClass="active" 
      to="about" 
      spy={true} 
      smooth={true} 
      offset={-100} 
      duration={200} 
    >
    <FcAbout title="About"/>
    </Link>

</div>
<div className="nav-link flex items-center gap-2 cursor-pointer">
  <Link 
      activeClass="active" 
      to="education" 
      spy={true} 
      smooth={true} 
      offset={-100} 
      duration={200} 
    >
      <FcGraduationCap title="Education"/>
    </Link>


</div>
<div className="nav-link flex items-center gap-2 cursor-pointer">
  <Link 
      activeClass="active" 
      to="techStack" 
      spy={true} 
      smooth={true} 
      offset={-100} 
      duration={200} 
    >
        <FcCommandLine title="Projects"/>
    </Link>

</div>
<div className="nav-link flex items-center gap-2 cursor-pointer">
  <Link 
      activeClass="active" 
      to="projects" 
      spy={true} 
      smooth={true} 
      offset={-100} 
      duration={200} 
    >
      <FcSelfServiceKiosk title="Technology Stack"/>

    </Link>
</div>

<div className="nav-link flex items-center gap-2 cursor-pointer">
  <Link 
      activeClass="active" 
      to="contact" 
      spy={true} 
      smooth={true} 
      offset={-100} 
      duration={200} 
    >
      < FcContacts title="Contact"/>
    </Link>

</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
