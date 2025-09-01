import React from 'react'
import { Link } from "react-router-dom";
import "./nav.css"

export default function Nav() {
  return (
    <div>
        <nav className='bg-black text-white flex justify-between p-4 items-center '>
        <div className='text-3xl capitalize'>sneha sharma</div>
        <input type="checkbox" name="check-nav" id="check-nav" className='hidden nav-check float-right' />
        <label htmlFor="check-nav" className='text-4xl float-right '><i class="ri-menu-3-line check-label"></i></label>
        <div className="flex text-xl nav-link">
            <Link to="/" className='nav-border p-3 mx-3'>Home</Link>
            <Link to="/About" className='nav-border p-3 mx-3'>About</Link>
            <Link to="/Project" className='nav-border p-3 mx-3'>Project</Link>
            <Link to='/Contact' className='nav-border p-3 mx-3'>Contact</Link>
        </div>
        </nav>
    </div>
  )
}
