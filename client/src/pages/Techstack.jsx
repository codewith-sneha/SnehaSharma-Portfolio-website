import React from 'react'
import { BsFiletypeHtml, } from "react-icons/bs";
import { IoLogoJavascript, IoLogoCss3 } from "react-icons/io";
import { FaBootstrap, FaReact,FaPython , FaJava, FaNodeJs, FaGithub  } from "react-icons/fa";
import { SiTailwindcss, SiExpress,SiMongodb } from "react-icons/si";
import { PiFileCppLight,PiFileCLight,PiFileSqlLight } from "react-icons/pi";
import { Slide,Fade } from "react-reveal";
import { SiCocos } from "react-icons/si";
import { SiTypescript } from "react-icons/si";

export default function Techstack() {
    const tech = [
        { name: "React JS", icon: FaReact },
        { name: "JavaScript", icon: IoLogoJavascript },
        { name: "TypeScript", icon: SiTypescript },
        { name: "Bootstrap", icon: FaBootstrap },
        { name: "Tailwind", icon: SiTailwindcss },
        { name: "C++", icon: PiFileCppLight },
        { name: "HTML", icon: BsFiletypeHtml },
        { name: "CSS", icon:  IoLogoCss3 },
        { name: "C", icon: PiFileCLight },
        { name: "Python", icon: FaPython },
        { name: "Java", icon: FaJava },
        { name: "cocos", icon: SiCocos },
        { name: "Git & Github", icon:  FaGithub  },
        { name: "SQL", icon: PiFileSqlLight },
        { name: "Node JS", icon: FaNodeJs },
        { name: "Express JS", icon: SiExpress },
        { name: "MongoDB", icon: SiMongodb },
    ];

    return (
        
        <div id='techStack' className='flex flex-col items-center w-[73vw] m-auto min-h-[400px] bg-blue-200 p-8 text-center rounded-lg shadow mb-[100px] media-tech'>
            <div className='flex flex-col'>
                <h1 className='capitalize text-4xl text-blue-900 font-serif mb-6'>Technology Stack</h1>
                <h2 className='text-xl capitalize text-yellow-900'>Including Programming Languages, Frameworks, Front-end Tools, Back-end Tools,and Databases.</h2>
                <hr className='w-[50vw] mt-4 h-1 text-blue-950 text-center m-auto'/>
            </div>
            <div className='w-[65vw] min-h-[200px] tech-language-media bg-white rounded-xl my-6 p-5'>
                <div className='grid grid-cols-4 gap-4 tech-grid'>
                    {tech.map((v, i) => (
                        <Fade left>
                        <div className='flex flex-col items-center gap-2 bg-slate-100 hover:bg-blue-300 cursor-pointer py-4 rounded-lg hover:shadow hover:scale-105 transition-colors duration-700 ease-in' key={i}>
                            <v.icon className="text-4xl mt-2"/> 
                            <p>{v.name}</p>
                        </div>
                        </Fade>
                    ))}
                </div>
            </div>
        </div>
        
    );
}
