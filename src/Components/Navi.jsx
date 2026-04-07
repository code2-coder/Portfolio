import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navi = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="w-full sticky top-0 z-50 bg-white/60 backdrop-blur-md supports-[backdrop-filter]:bg-white/60 transition-all duration-300">
      
      {/* Navbar */}
      <div className="flex justify-between px-8 h-16 items-center shadow-md">
        
        {/* Logo */}
        <a href="#home">
          <h2 className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent text-2xl font-bold">
            Vaibhav Pawar
          </h2>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:block">
          <ul className="flex gap-8 text-base font-medium">
            {["home", "about", "projects", "skills", "education", "contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item}`}
                  className="relative inline-block text-gray-800
                  hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600
                  hover:bg-clip-text hover:text-transparent
                  after:absolute after:left-0 after:-bottom-1
                  after:h-[3px] after:w-0
                  after:bg-gradient-to-r after:from-purple-600 after:to-blue-600
                  after:transition-all after:duration-300
                  hover:after:w-full capitalize"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Button */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            className="text-gray-800 hover:text-purple-600 transition-colors duration-300"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu (Animated) */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md shadow-lg border-t transform transition-all duration-300 ${
          isMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col gap-4 p-6 text-base font-medium">
          {["home", "about", "projects", "skills", "education", "contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                onClick={closeMenu}
                className="block py-2 text-gray-800 hover:text-purple-600 transition-colors duration-300 capitalize"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Navi;