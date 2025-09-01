import React from "react";
import { MdEmail } from "react-icons/md";
import { FaLinkedin , FaGit, FaGithub} from "react-icons/fa";
import { TfiEmail } from "react-icons/tfi";
import {Slide ,Zoom , Fade} from "react-reveal";
import RubberBand from "react-reveal/RubberBand"
import { useState,useEffect } from "react";
import { useRef } from 'react';
import emailjs from '@emailjs/browser';
import toast, { Toaster } from 'react-hot-toast';

export default function Contact() {

    const [formData, setFormData] = useState({
      name: '',
      email: '',
      message: ''
    });
  
    const form = useRef();

    const sendEmail = (e) => {
      e.preventDefault();
  
      emailjs
        .sendForm('service_iuayupc', 'template_f6f98na', form.current, {
          publicKey: 'Vjq2-dz4SNw6ep5GT',
        })
        .then(
          () => {
            console.log('SUCCESS!');
            toast.success("Email sent sucessfully😀");
          },
          (error) => {
            console.log('FAILED...', error.text);
            toast.error("OPPS! 😥..failed to send Email");
          },
        );

        setFormData({
          name:"",
          message:"",
          email:""
        })
    };

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData({ ...formData, [name]: value });
    };
  
   
  
  return (
    
    <div id="contact" className="media-contact flex flex-col items-center m-auto w-[73vw] mb-[100px] rounded-lg shadow min-h-[400px] bg-violet-300 py-8 font-semibold">
        <Toaster
  position="top-center"
  reverseOrder={false}
/>
      <div className="flex items-center gap-4 contact">
        <RubberBand>
        <h1 className="text-5xl capitalize main-heading text-teal-950 ">
          contact me{" "}
        </h1>
        </RubberBand>
        <img
          className="rounded-full h-[70px]"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrI58O5s6ZDrKuEvCuUdR6iVxsMW1MTxotWA&s"
          alt=""
        />
      </div>
      <div className="flex flex-col mb-0 ">
        <Zoom>
        <div className="bg-purple-200 contact-form w-[50vw] my-8 rounded-lg shadow-lg p-4 flex flex-col items-center m-auto">
          <form ref={form} onSubmit={sendEmail}>
            <h1 className=" mt-2 text-base text-gray-700">
              fill this form to contact me !
            </h1>
            <div className="flex flex-col items-center m-auto">
              <input
                type="text"
                onChange={handleChange}
                name="name"
                value={formData.name}
                id="name"
                placeholder="Enter Your Name"
                className="p-3 m-2 w-[40vw] text-xl rounded-lg input-border"
              />
              <input
                type="email"
                onChange={handleChange}
                name="email"
                id="email"
                value={formData.email}
                placeholder="Enter Your Email"
                className="p-3 w-[40vw] text-xl  m-2 rounded-lg input-border"
              />
              <textarea
                rows={4}
                name="message"
                id="message"
                onChange={handleChange}
                value={formData.message}
                placeholder="Enter Your Message Here"
                className="p-3 w-[40vw] text-xl m-2 rounded-lg input-border"
              ></textarea>
              <button className="p-2 m-2 bg-green-600 px-4 rounded-lg text-xl capitalize hover:bg-green-700 cursor-pointer hover:scale-105">
                message me
              </button>
            </div>
          </form>
        </div>
        </Zoom>
        <div className="flex justify-center mt-9 my-3 items-center gap-1">
          <div className="bg-gray-600 w-[20vw] h-[2px]"></div>
          <div>
            <h1 className="text-base text-gray-600">OR</h1>
          </div>
          <div className="bg-gray-600 w-[20vw] h-[2px]"></div>
        </div>
        <div className="flex flex-col items-center gap-3">
          <div className="capitalize text-gray-800">
            contact with
          </div>
        <div className="flex items-center justify-center capitalize gap-8 text-4xl">
          <Fade bottom>
<div >
<a href="mailto:imsnehasharma0326@gmail.com" className="text-blue-500 hover:underline">
  <TfiEmail className="text-red-500 hover:scale-110 cursor-pointer"/>
</a>
</div>
<div >
  <a href="https://github.com/codewith-sneha">
  <FaGithub className="hover:scale-110 cursor-pointer"/>
  </a>
</div>
<div >
  <a href="https://www.linkedin.com/in/sneha-sharma-03s26">
  <FaLinkedin className="text-blue-800 hover:scale-110 cursor-pointer"/>
  </a>
</div>
</Fade>
        </div>
        </div>
      </div>
    </div>
  
  );
}
