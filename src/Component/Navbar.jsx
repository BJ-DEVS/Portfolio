

import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX, FiHome, FiUser, FiCode, FiBriefcase, FiMail } from "react-icons/fi"; 
import Logo from "../Pages/Logo.jsx";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: "Home", path: "/", icon: <FiHome className="inline-block mr-2" size={20} /> },
    { name: "Skills", path: "/Skills", icon: <FiCode className="inline-block mr-2" size={20} /> },
    { name: "Portfolio", path: "/Projects", icon: <FiBriefcase className="inline-block mr-2" size={20} /> },
    { name: "About", path: "/About", icon: <FiUser className="inline-block mr-2" size={20} /> },
    { name: "Contact", path: "/Contact", icon: <FiMail className="inline-block mr-2" size={20} /> },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/30 backdrop-blur-md px-4 sm:px-8 md:px-12 lg:px-14 py-3 z-[90] border-b border-none">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        
        {/* LOGO WITH HOVER EFFECT */}
        <div className="flex items-center">
          <Link 
            to="/" 
            onClick={closeMenu} 
            className="group flex items-center gap-0 hover:gap-2 transition-all duration-300"
          >
            <Logo />
            {/* Text hidden by default, expands on hover */}
         {/* Responsive Text Container */}
    <div className="
      /* Mobile: Hamesha visible rakhen ya chota rakhen (Optional) */
      /* Agar aap chahte hain mobile par bhi hover par hi aaye, toh max-w-0 hi rehne den */
      max-w-0 overflow-hidden transition-all duration-500 ease-in-out 
      
      /* Desktop: Hover karne par expand hoga */
      group-hover:max-w-[160px] sm:group-hover:max-w-[200px] 
      group-hover:ml-2 sm:group-hover:ml-3
    ">
      <span className="
        /* Font size responsive: mobile par chota, desktop par bada */
        text-lg sm:text-xl md:text-2xl 
        font-black tracking-tighter text-white whitespace-nowrap uppercase
      ">
        BJ<span className="text-cyan-400">.</span>DEVS
      </span>
    </div>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-10 xl:gap-14 text-[14px] lg:text-[16px] font-semibold tracking-wide text-gray-300">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className="flex items-center hover:text-cyan-500 transition-colors duration-300"
                onClick={closeMenu}
              >
                {link.icon} {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-gray-300 focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <FiX size={28} className="text-cyan-500" /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black border-t border-gray-800 shadow-lg z-50 animate-in fade-in slide-in-from-top-2 duration-300 h-screen">
          <ul className="flex flex-col items-center gap-8 py-12 text-[20px] font-semibold tracking-wide text-gray-300">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="flex items-center hover:text-cyan-500 transition-colors duration-300"
                  onClick={closeMenu}
                >
                  <span className="text-cyan-500 mr-3 text-2xl">{link.icon}</span>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;