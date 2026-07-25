import React from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaCode, FaLaptopCode, FaBrain, FaPaintBrush, FaCloudUploadAlt, FaEllipsisH } from 'react-icons/fa'

const domains = [
  { 
    label: "Web Development", 
    path: "web", 
    color: "from-indigo-500 via-purple-500 to-pink-500", 
    icon: <FaLaptopCode />, 
    tooltip: "Building responsive and scalable web apps"
  },
  { 
    label: "Coding Language", 
    path: "CodingLanguage", 
    color: "from-cyan-500 via-blue-500 to-indigo-500", 
    icon: <FaCode />,
    tooltip: "Core programming languages for problem solving"
  },
  { 
    label: "AI/ML & Data Science", 
    path: "ai", 
    color:"from-green-400 via-teal-500 to-blue-500", 
    icon: <FaBrain />, 
    tooltip: "Turning data into intelligent insights"
  },
  { 
    label: "Design", 
    path: "design", 
    color: "from-pink-400 via-red-500 to-yellow-500", 
    icon: <FaPaintBrush />, 
    tooltip: "Crafting user-friendly and aesthetic interfaces"
  },
  { 
    label:"Deployment", 
    path:"deployment", 
    color:"from-purple-500 via-indigo-500 to-blue-500", 
    icon: <FaCloudUploadAlt />, 
    tooltip: "Deploying apps with modern DevOps practices"
  },
  { 
    label: "Others", 
    path: "Others", 
    color: "from-gray-400 via-slate-500 to-indigo-600", 
    icon: <FaEllipsisH />, 
    tooltip: "Additional skills for collaboration and efficiency"
  },
]

export const LandingSkill = () => (
  <motion.div
    className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-center px-6 py-16"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
    style={{ 
      backgroundImage: 'url("/bg1.jpg")', 
      backgroundRepeat: 'no-repeat', 
      backgroundSize: 'cover', 
      backgroundPosition: 'center' 
    }}
  >
    
    <motion.h1
      className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 mb-12"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      Explore Skills by Domain
    </motion.h1>

   
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 justify-items-center">
      {domains.map(({ label, path, color, icon, tooltip }) => (
        <motion.div
          key={path}
          whileHover={{ scale: 1.08, rotate: 1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 250, damping: 15 }}
          className="w-full max-w-lg group relative"
        >
          <NavLink to={`/skill/${path}`}>
            <div
              className={`relative w-full px-8 py-10 rounded-2xl shadow-xl bg-gradient-to-r ${color} transition-all duration-500 hover:shadow-xl hover:scale-105`}
            >
               
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                whileHover={{ rotate: 10, scale: 1.2 }}
                className="flex justify-center mb-4 text-4xl text-white"
              >
                {icon}
              </motion.div>

             
              <span className="block text-center text-lg sm:text-xl font-bold font-serif text-white">
                {label}
              </span>

             
              <p className="mt-2 text-sm text-gray-200 font-light text-center">
                {tooltip}
              </p>
 
            </div>
          </NavLink>
        </motion.div>
      ))}
    </div>

    {/* Explore Projects Button */}
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="px-6 py-3 rounded-lg font-semibold text-black shadow-lg transition-all duration-300 bg-gradient-to-r from-fuchsia-400 via-slate-300 to-cyan-400 hover:from-purple-500 hover:via-cyan-500 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 mt-14"
    >
      <NavLink to='/landingproject' className="text-lg font-semibold text-center hover:text-white">
        Explore My Projects 🚀
      </NavLink>
    </motion.button>
  </motion.div>
)
