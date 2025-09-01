import React from 'react'
import profile from '../assets/P2.jpeg'
import Typewriter from "typewriter-effect";
import { Slide } from "react-reveal";


export default function About({toggle}) {
   
  return (
    <Slide right>
    <div id='about' className={`mb-[100px] flex justify-center m-auto  about-div sm:mx-1 md:mx-1 ${toggle ?"w-[74vw]":"w-[90vw]" }`} >
<div className='bg-blue-100 shadow flex m-auto p-9 py-18 pb-20 flex-col gap-10 items-center justify-center rounded-lg mb-[100px] media-about-section'>
    <div>
        <h1 className='capitalize text-5xl text-green-900 main-heading border-b-2 border-b-slate-600 rounded-lg font-semibold'>about me </h1>
    </div>
    <div className='flex gap-6 items-center justify-center media-about m-auto'>
    <div className='w-[230px]'>
    <img src={profile} alt="pic" className='h-[250px] w-[230px] rounded-lg sm:w-[200px] sm:[200px] object-cover'/>
    </div>
    <div className='w-[48vw] min-h-[280px]  bg-white media-para rounded-lg'>
<p className='text-base mx-8 p-4 rounded-xl font-serif' id='about'>
<Typewriter
              options={{
                loop: true,
                delay: 75,
              }}
              onInit={(typewriter) => {
                typewriter
                  .pauseFor(500)
                  .typeString('My name is <strong>Sneha Sharma</strong>, a <strong>BCA graduate</strong> from <strong>Jagan Institute of Management Studies (JIMS)</strong> and currently pursuing my <strong>Master of Computer Applications (MCA)</strong> from <strong>IGNOU University</strong>. I am working as a <strong>Frontend Developer</strong> at <strong>Rein Games Pvt. Ltd.</strong>, where I specialize in building responsive user interfaces using <strong>React.js, TypeScript, and Tailwind CSS</strong>. I have hands-on experience with <strong>C, C++, Java, Python</strong>, and modern web technologies such as <strong>HTML, CSS, JavaScript, and Bootstrap</strong>, along with training in the <strong>MERN Stack</strong>. My passion for software development drives me to continuously learn and grow, with a particular interest in advancing my skills as a <strong>C++ Developer</strong>. Beyond academics and development, I have a strong inclination towards <strong>research and writing</strong>. I have authored two research papers, including one that received the <strong>Best Paper Award</strong> at an international conference. I was also part of the <strong>Newsletter Team</strong> at JIMS as a content writer and contributed to the <strong>Geek Room Web Department</strong>. Outside of work, I enjoy <strong>dance and creative writing</strong>, which keep me balanced and inspired.')
                  .pauseFor(500)
                  .start();
              }}
            />  
 </p>

    </div>
    </div>
</div>
    </div>
    </Slide>
  )
}
 // .pauseFor(100)
                  // .deleteChars(14)
                 // .typeString('