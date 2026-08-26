import React from 'react'
import Typewriter from "typewriter-effect";
import Sneha from '../assets/Sneha.pdf';
import Sneha_Resume from '../assets/Sneha_Resume.pdf';
import { Slide , Fade } from 'react-reveal';
import MobileNav from './MobileNav';
import { Link, Button, Element, Events, animateScroll as scroll, scrollSpy } from 'react-scroll';

export default function Home() {
  return (
    <>
{/* <a href download={sneha.pdf}></a> 
window+. for emoji
*/}
<MobileNav/>
<div className="flex flex-col gap-3 ml-6 mb-[100px]" id='home'>
  <Slide top>
    <h1 className='text-5xl capitalize text-pink-800 main-heading'>sneha sharma</h1>
    
            <h1 className="text-2xl capitalize font-serif">hi 🙋‍♀️ i am ... </h1>
            <h1 className="text-3xl capitalize text-blue-800">
              <Typewriter
                options={{
                  strings: ["IGDTUW Rank 5 | NIMCET AIR 226","Ex-Developer @Rein Games","AI Enthusiast"],
                  autoStart: true,
                  loop: true,
                }}
              />
            </h1>
            </Slide>
            <Fade bottom>
            <div className='my-5 flex gap-10 '>
                
                <Link className="cursor-pointer border border-3 p-3 px-6 text-2xl capitalize bg-green-700 text-white rounded-lg"
      activeClass="active" 
      to="contact" 
      spy={true} 
      smooth={true} 
      offset={-100} 
      duration={200} 
    >
      hire me
    </Link>
                <a className='border border-3 p-3 px-6 text-2xl capitalize bg-blue-700 text-white rounded-lg' target='_blank' href={Sneha_Resume} download={Sneha_Resume.pdf}>resume</a>
            </div>
            </Fade>
          </div>
    </>
  )
}
