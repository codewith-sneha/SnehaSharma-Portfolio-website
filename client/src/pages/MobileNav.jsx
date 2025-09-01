import React, { useState } from 'react'
import { FcHome , FcAbout } from "react-icons/fc";
import { Link, Button, Element, Events, animateScroll as scroll, scrollSpy } from 'react-scroll';
import { FcGraduationCap , FcCommandLine, FcContacts , FcSelfServiceKiosk } from "react-icons/fc";
import { Zoom , Fade, Slide } from "react-reveal";

export default function MobileNav() {
    const [open,setopen]=useState(false);
    const change = ()=>{
        setopen(!open);
    }
  return (
    <div className='mobile-nav w-full flex flex-col mb-3'>
        <div className='flex  w-full sticky-nav bg-black text-white p-2'>
        <input type="checkbox" name="check-nav" id="check-nav" className='hidden nav-check float-right' />
        <label htmlFor="check-nav" className='text-4xl float-right '><i class="ri-menu-3-line check-label" onClick={change}></i></label>
        <h1 className='text-3xl capitalize main-heading'>my portfolio</h1>
        </div>
        {
            open?(
                <Slide left>
                <div className='mobile-nav-link sticky-nav flex w-[80%] flex-col bg-gray-800 text-white p-4 items-start justify-start my-1 m-auto gap-6 text-xl poppins rounded-lg '>
                      
                <div className="link flex items-center gap-2 cursor-pointer font-medium hover:text-blue-700">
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
                <div className="hover:text-blue-700 font-medium link flex items-center gap-2 cursor-pointer">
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
                <div className="hover:text-blue-700 font-medium link flex items-center gap-2 cursor-pointer">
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
                <div className="hover:text-blue-700 font-medium link flex items-center gap-2 cursor-pointer">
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
                <div className="hover:text-blue-700 font-medium link flex items-center gap-2 cursor-pointer">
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
                
                        </div></Slide>
            ):""
        }
       
    </div>
  )
}
