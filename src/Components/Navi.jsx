import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

const Navi = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }
  return (
    <div className="w-auto sticky top-0 z-50 bg-white/30 backdrop-blur-mdsticky top-0 z-50 bg-white/60 backdrop-blur-md supports-[backdrop-filter]:bg-white/60 transition-all duration-300">
      <div className="flex flex-row justify-between pl-8 pr-8 h-15 text-center items-center shadow-md">
        <div className="">
            <h2 className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent text-2xl font-bold">Vp</h2>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:block">
            <ul className='flex flex-row gap-8 font-sans text-base'>
                <li><a href="#home" className="relative inline-block font-medium
text-gray-800
hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600
hover:bg-clip-text hover:text-transparent
after:absolute after:left-0 after:-bottom-1
after:h-[3px] after:w-0
after:bg-gradient-to-r after:from-purple-600 after:to-blue-600
after:transition-all after:duration-300
hover:after:w-full">Home</a></li>
                <li><a href="#about" className="relative inline-block font-medium
text-gray-800
hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600
hover:bg-clip-text hover:text-transparent
after:absolute after:left-0 after:-bottom-1
after:h-[3px] after:w-0
after:bg-gradient-to-r after:from-purple-600 after:to-blue-600
after:transition-all after:duration-300
hover:after:w-full">About</a></li>
                <li><a href="#projects" className="relative inline-block font-medium
text-gray-800
hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600
hover:bg-clip-text hover:text-transparent
after:absolute after:left-0 after:-bottom-1
after:h-[3px] after:w-0
after:bg-gradient-to-r after:from-purple-600 after:to-blue-600
after:transition-all after:duration-300
hover:after:w-full" >Projects</a></li>
                <li><a href="#skills" className="relative inline-block font-medium
text-gray-800
hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600
hover:bg-clip-text hover:text-transparent
after:absolute after:left-0 after:-bottom-1
after:h-[3px] after:w-0
after:bg-gradient-to-r after:from-purple-600 after:to-blue-600
after:transition-all after:duration-300
hover:after:w-full" >Skills</a></li>
                <li><a href="#education" className="relative inline-block font-medium
text-gray-800
hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600
hover:bg-clip-text hover:text-transparent
after:absolute after:left-0 after:-bottom-1
after:h-[3px] after:w-0
after:bg-gradient-to-r after:from-purple-600 after:to-blue-600
after:transition-all after:duration-300
hover:after:w-full" >Education</a></li>
                <li><a href="#contact" className="relative inline-block font-medium
text-gray-800
hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600
hover:bg-clip-text hover:text-transparent
after:absolute after:left-0 after:-bottom-1
after:h-[3px] after:w-0
after:bg-gradient-to-r after:from-purple-600 after:to-blue-600
after:transition-all after:duration-300
hover:after:w-full" >Contact</a></li>
            </ul>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-gray-800 hover:text-purple-600 transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md shadow-lg border-t">
          <ul className='flex flex-col gap-4 font-sans text-base p-6'>
            <li><a href="#home" onClick={closeMenu} className="block py-2 text-gray-800 hover:text-purple-600 transition-colors duration-300">Home</a></li>
            <li><a href="#about" onClick={closeMenu} className="block py-2 text-gray-800 hover:text-purple-600 transition-colors duration-300">About</a></li>
            <li><a href="#projects" onClick={closeMenu} className="block py-2 text-gray-800 hover:text-purple-600 transition-colors duration-300">Projects</a></li>
            <li><a href="#skills" onClick={closeMenu} className="block py-2 text-gray-800 hover:text-purple-600 transition-colors duration-300">Skills</a></li>
            <li><a href="#education" onClick={closeMenu} className="block py-2 text-gray-800 hover:text-purple-600 transition-colors duration-300">Education</a></li>
            <li><a href="#contact" onClick={closeMenu} className="block py-2 text-gray-800 hover:text-purple-600 transition-colors duration-300">Contact</a></li>
          </ul>
        </div>
      )}
    </div>
  )
}

export default Navi
