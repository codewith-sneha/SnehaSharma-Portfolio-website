import { useState } from 'react'
import './App.css';
import Nav from './pages/Nav';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Project from './pages/Project';
import About from './pages/About';
import Contact from './pages/Contact';
import Sidebar from './pages/Sidebar';
import MobileNav from './pages/MobileNav';

function App() {

  return (
    <>
    {/* <Router>
     <Sidebar/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/About' element={<About/>}></Route>
        <Route path='/Project' element={<Project/>}></Route>
        <Route path='/Contact' element={<Contact/>}></Route>
      </Routes>
    </Router> */}
    <Sidebar className="sticky-nav"/>

    </>
  )
}

export default App
