"use client";
// @flow strict
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-transparent relative z-50">
      <div className="flex items-center justify-between py-5">
        <div className="flex flex-shrink-0 items-center">
          <Link
            href="/"
            className="text-[#16f2b3] text-3xl font-bold">
            DHRUV TULI
          </Link>
        </div>

        <div className="flex items-center gap-4 md:order-2">
          <button
            className="md:hidden p-2 text-white"
            onClick={toggleMenu}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <ul className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row items-start md:items-center w-full md:w-auto absolute md:static top-20 left-0 bg-[#0d1224] md:bg-transparent p-5 md:p-0 shadow-lg md:shadow-none space-y-4 md:space-y-0 md:space-x-1 text-sm transition-all duration-300 z-40`} id="navbar-default">
          <li>
            <Link className="block md:px-4 py-2 no-underline outline-none hover:no-underline" href="/#about" onClick={() => setIsOpen(false)}>
              <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">ABOUT</div>
            </Link>
          </li>
          <li>
            <Link className="block md:px-4 py-2 no-underline outline-none hover:no-underline" href="/#experience" onClick={() => setIsOpen(false)}><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">EXPERIENCE</div></Link>
          </li>
          <li>
            <Link className="block md:px-4 py-2 no-underline outline-none hover:no-underline" href="/#skills" onClick={() => setIsOpen(false)}><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">SKILLS</div></Link>
          </li>
          <li>
            <Link className="block md:px-4 py-2 no-underline outline-none hover:no-underline" href="/#education" onClick={() => setIsOpen(false)}><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">EDUCATION</div></Link>
          </li>
          <li>
            <Link className="block md:px-4 py-2 no-underline outline-none hover:no-underline" href="/#projects" onClick={() => setIsOpen(false)}><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">PROJECTS</div></Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;