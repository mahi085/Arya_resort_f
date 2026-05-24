import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion } from "framer-motion";
import shivanshlogo from "../assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/aboutus" },
    { name: "Events", path: "/event" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <>
      <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* LOGO */}
            <Link
              to="/"
              className="flex items-center flex-shrink-0"
            >
              <img
                src={shivanshlogo}
                alt="Arya Resort Logo"
                className="h-16 w-auto object-contain"
              />
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden md:flex flex-1 justify-center items-center space-x-10">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className="relative px-1 text-sm font-medium text-gray-600 hover:text-orange-500 transition duration-300"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={
                          isActive
                            ? "text-orange-500"
                            : ""
                        }
                      >
                        {link.name}
                      </span>

                      {isActive && (
                        <motion.div
                          layoutId="nav-underline"
                          className="absolute left-0 -bottom-1 h-[2px] w-full bg-orange-500"
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 30,
                          }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* BOOK BUTTON */}
            <div className="hidden md:block">
              <button className="bg-orange-500 text-white px-6 py-3 rounded-full hover:bg-orange-600 transition duration-300">
                Book Now
              </button>
            </div>

            {/* MOBILE MENU BUTTON */}
            <div className="md:hidden">
              <button
                onClick={() =>
                  setIsOpen(!isOpen)
                }
                className="text-gray-700"
              >
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>

          </div>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <div className="px-5 py-4 space-y-3">

              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() =>
                    setIsOpen(false)
                  }
                  className={({ isActive }) =>
                    `block py-2 text-base font-medium ${
                      isActive
                        ? "text-orange-500 border-b border-orange-500"
                        : "text-gray-700"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              <button className="w-full bg-orange-500 text-white py-3 rounded-full hover:bg-orange-600">
                Book Now
              </button>

            </div>
          </div>
        )}
      </nav>

      {/* Spacer because navbar is fixed */}
      <div className="h-20"></div>
    </>
  );
};

export default Navbar;