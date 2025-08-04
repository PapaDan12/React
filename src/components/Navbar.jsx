import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav 
      className="bg-gradient-to-l from-blue-800 to-purple-600 flex justify-between items-center px-5 py-3 "
      >
        <Link to="/">
        <button
         className="text-shadow-red-700 rounded-full bg-amber-800 p-2 hover:bg-amber-600 text-amber-500  hover:text-blue-400 cursor-pointer text-xl hover:transform hover:translate-x-2"
         >
          Swirlzy
          </button>
          </Link>
        
    
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

    
        <ul className={`flex-col md:flex-row md:flex gap-10 text-white cursor-pointer absolute md:static top-16 left-0 w-full md:w-auto bg-gradient-to-l from-blue-800 to-purple-600 md:bg-none transition-all duration-300 ${menuOpen ? 'flex' : 'hidden'} md:gap-10 md:items-center`}>
       <Link to="/next" >   <li className="px-4 py-2 md:p-0 hover:text-blue-400 hover:transform hover:translate-x-2">OFFICE FURNITURE</li> </Link>
       <Link to="/play">   <li className="px-4 py-2 md:p-0 hover:text-blue-400 hover:transform hover:translate-x-2">DESIGN SERVICES</li> </Link>
          <li className="px-4 py-2 md:p-0 hover:text-blue-400 hover:transform hover:translate-x-2">STORE</li>
          <li className="px-4 py-2 md:p-0 hover:text-blue-400 hover:transform hover:translate-x-2">FREE INSTALLATION</li>
        </ul>
          <Link to="/me">
        <button
         className="hidden bg-red-800 p-2 rounded-full md:block mr-5 text-white cursor-pointer hover:text-purple-300 hover:bg-red-600 hover:transform hover:translate-x-2"
         >
          Build My Office
          </button>
          </Link>
      </nav>
    </>
  )
}

export default Navbar
