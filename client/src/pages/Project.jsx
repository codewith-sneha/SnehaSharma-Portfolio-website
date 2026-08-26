import React from "react";
import { Slide,Flip,Fade } from "react-reveal";
import logo from '../assets/logo.jpeg';
import toast, { Toaster } from "react-hot-toast";
import shopping from '../assets/shopping.jpeg';
import chatbot from '../assets/chatbot.jpeg';
import contactDairy from '../assets/contactDiary.jpeg'

export default function Project() {
  const notify = () =>
    toast("This project is going live soon... kindly stay tuned!", {
      icon: '🚀',
    });
  const projects = [
    {
      title: "GPTify",
      description: "AI-chatbot using gemini api key ",
      role: "full stack",
      stack: "MERN Stack Project",
      image: chatbot,
      link:"https://ai-chatbot-five-kappa-39.vercel.app/",
    },
    {
      title: "Shopingo",
      description: "Ecommerce website",
      role: "full stack",
      stack: "MERN Stack Project",
      image: shopping,
      link:"https://shopingo-six.vercel.app/",
    },
    {
      title: "My First Step",
      description: "Kindergarten website",
      role: "Front-end Developer",
      stack: "MERN Stack Project",
      image: logo,
      link:"https://my-firststep.com/",
    },
    {
      title: "Contact Diary",
      description: "MERN-STACK website (crud functions)",
      role: "MERN Stack dev",
      stack: "MERN Stack Project",
      image: contactDairy,
      link:"https://contact-diary-1234.netlify.app/login",
    },
    
    {
      title: "Sneha Sharma",
      description: "My Portfolio",
      role: "Full-stack Developer",
      stack: "MERN Stack Project",
      image: "https://www.swic.edu/wp-content/uploads/2021/05/portfolio.png",
      link: "/",
    },
    {
        title: "Calculator",
        description: "Let's Calculate, you can perform any calculation using this",
        stack: "HTML,CSS,JAVASCRIPT",
        image: "https://www.princetonreview.com/cms-content/CanYouUseCalculatoronGMAT.jpg",
        link: "https://sneha-calculator.netlify.app/",
      },
      {
        title: "Joke Generator",
        description: "Jokes related to Programming, it is made using jokes apis",
        stack: "HTML,CSS,JAVASCRIPT",
        image: "https://www.apifonica.com/public/img/blog/programming-jokes-1-apifonica-blog.webp",
        link: "https://progamming-joke-generator.netlify.app/",
      },
      {
        title: "Tic Tac Toe",
        description: "Let's Play Together, you can play with your friends",
        stack: "HTML,CSS,JAVASCRIPT",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJd6tIrqyz0C3Quc9ohvlqK6DhvTXO2gJKQA&s",
        link: "https://sneha-tic-tac-toe.netlify.app/",
      },
      {
        title: "Stone Paper Scissor",
        description: "Make Your Move to play, it is a static website where there is : you vs. computer ",

        stack: "HTML,CSS,JAVASCRIPT",
        image: "https://static.vecteezy.com/system/resources/previews/000/693/105/non_2x/cartoon-rock-paper-scissors-vector-characters.jpg",
        link: "https://sneha-stone-paper-scissor.netlify.app/",
      },
      {
        title: "Spotify clone",
        description: "listen music bindass, it is a clone of spotify's ui design",
        stack: "HTML,CSS,JAVASCRIPT",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScUQJg7R2-jX0jMxd505B5D7qOQgL3gZ884w&s",
        link: "https://sneha-spotify.netlify.app/",
      },
      {
        title: "Analog Clock",
        description: "watch time, it is a static analog watch website",
        stack: "HTML,CSS,JAVASCRIPT",
        image: "https://wallmantra.com/wp-content/uploads/wallmantra-mdf-clocks-colour-palette-wall-clock-30130850758822.jpg",
        link: "https://sneha-analog-clock.netlify.app/",
      },
  ];

  return (
    
    <div id="projects" className="min-h-[400px] bg-orange-100 w-[73vw] media-project flex items-center flex-col m-auto mb-[100px] rounded-lg shadow">
      <div className="main-heading text-4xl capitalize m-6">
        <h1 className="font-semibold">My Projects</h1>
      </div>
      <div>
        <p className="text-xl mb-4 capitalize text-orange-800">
          Here are a few of my projects...
        </p>
      </div>
      <div className="cards media-card grid gap-6 px-3 w-[70vw] justify-center  lg:grid-cols-3 ">
        {projects.map((project, index) => (
          <Fade up>
          <div key={index} className="card mb-5 hover:opacity-95 hover:scale-105 cursor-pointer hover:shadow-xl  flex flex-col rounded-lg bg-slate-100 w-[300px] min-h-[260px] my-4 items-center">
            <div className="w-[260px] h-[200px] my-2 flex flex-col justify-center">
              <img
                src={project.image}
                alt={project.title}
                className="rounded-lg w-[260px] h-[200px]"
              />
              <hr className="h-[2px] bg-gray-200 mt-2" />
            </div>
            <div className="flex gap-2 flex-col capitalize items-center">
              <p className="p-4 bg-green-600 rounded-full mt-3 text-center font-semibold">
                {project.stack}
              </p>
              {project.role ? ( <p className="mb-3 text-base text-emerald-800">
                <strong>Role:</strong> {project.role}
              </p>) : ""}
             
            </div>
            <div className={`flex flex-col capitalize text-center text-xl items-center ${project.role ?"":"mt-3"} `}>
              <p>{project.title}</p>
              <p className="text-base">{project.description}</p>
              {typeof project.link === "function" ? (
                  <button
                    onClick={project.link}
                    className="my-4 bg-blue-900 px-4 py-2 text-white rounded-lg w-[90px] text-2xl hover:bg-blue-950 hover:scale-105"
                  >
                    Link
                  </button>
                ) : (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="my-4 bg-blue-900 px-4 py-2 text-white rounded-lg w-[90px] text-2xl hover:bg-blue-950 hover:scale-105"
                  >
                    Link
                  </a>
                )}
            </div>
          </div>
          </Fade>
        ))}
      </div>
      
    </div>
    
  );
}
