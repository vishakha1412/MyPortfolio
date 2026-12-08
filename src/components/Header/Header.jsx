
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBars,
  FaTimes,
  FaArrowRight,
} from "react-icons/fa";

const navItems = [
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skill" },
  { name: "Projects", path: "/landingproject" },
  { name: "Experience", path: "/experience" },
  { name: "Certificates", path: "/certificate" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
      isActive
        ? "text-white bg-white/10"
        : "text-gray-300 hover:text-white hover:bg-white/10"
    }`;

  return (
    <header className="fixed top-0 left-0 w-full z-[80] px-4 pt-4">
      <motion.nav
        initial={{ y: -35, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative max-w-6xl mx-auto rounded-2xl border border-white/10
        bg-[#0b1020]/65 backdrop-blur-2xl shadow-[0_8px_35px_rgba(0,0,0,0.3)]"
      >
        <div className="flex items-center justify-between px-5 md:px-7 py-3">

          
          <NavLink
            to="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 group"
          >
            <span className="w-10 h-10 flex items-center justify-center rounded-xl
              bg-gradient-to-br from-purple-500 to-cyan-400 text-white
              text-xl font-bold shadow-lg shadow-purple-500/20
              group-hover:scale-105 transition-transform">
              V
            </span>

            <span className="text-xl font-semibold tracking-wide text-white">
              Vishakha<span className="text-purple-400">✨</span>
            </span>
          </NavLink>

         
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={linkStyle}
              >
                {({ isActive }) => (
                  <span className="relative">
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className="absolute -bottom-2 left-0 right-0 h-[2px]
                          rounded-full bg-gradient-to-r from-purple-400 to-cyan-400"
                      />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </div>

         
          <NavLink
            to="/social"
            className="hidden lg:flex items-center gap-2 px-5 py-2.5
              rounded-full text-sm font-semibold text-white
              bg-gradient-to-r from-purple-600 to-indigo-500
              hover:from-purple-500 hover:to-cyan-500
              shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40
              transition-all duration-300"
          >
            Let's Talk
            <FaArrowRight className="text-xs" />
          </NavLink>

       
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center
              rounded-xl border border-white/10 bg-white/5 text-white
              hover:bg-white/10 transition"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <FaTimes size={19} /> : <FaBars size={19} />}
          </button>
        </div>

       
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="border-t border-white/10 px-5 py-4 flex flex-col gap-2">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <NavLink
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-3 rounded-xl text-sm font-medium
                        transition-all ${
                          isActive
                            ? "bg-purple-500/20 text-purple-300 border border-purple-400/20"
                            : "text-gray-300 hover:bg-white/10 hover:text-white"
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  </motion.div>
                ))}

                <NavLink
                  to="/social"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 mt-2
                    px-4 py-3 rounded-xl bg-gradient-to-r
                    from-purple-600 to-indigo-500 text-white
                    font-semibold text-sm"
                >
                  Let's Talk <FaArrowRight size={12} />
                </NavLink>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
};

export default Header;
