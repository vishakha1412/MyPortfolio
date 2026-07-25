import React from 'react'
import { useParams } from 'react-router-dom'
import { skillByDomain } from './SkillData'
import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { FaTools, FaCode, FaBrain, FaLaptopCode, FaPaintBrush, FaCloudUploadAlt } from 'react-icons/fa'
import skillIcons from './SkillIcons'
export const SkillPage = () => {
  const { domain } = useParams()
  const skills = skillByDomain[domain] || []

 
  const domainIcons = {
    web: <FaLaptopCode />,
    CodingLanguage: <FaCode />,
    ai: <FaBrain />,
    design: <FaPaintBrush />,
    deployment: <FaCloudUploadAlt />,
    Others: <FaTools />
  }

 

  return (
    <motion.div
      className="min-h-screen px-4 py-10 bg-gradient-to-br from-gray-900 via-black to-gray-800"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        backgroundImage: 'url("/bg1.jpg")',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
    
      <motion.div
        className="max-w-[80%] mx-auto bg-white rounded-2xl shadow-2xl border border-indigo-300 overflow-hidden"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-6 flex items-center justify-center gap-3">
          <span className="text-3xl">{domainIcons[domain]}</span>
          <h2 className="text-3xl md:text-4xl font-extrabold capitalize tracking-wide">
            {domain} Skills
          </h2>
        </div>

     
        <motion.div
          className="px-8 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 }
            }
          }}
        >
         {skills.map((skill, index) => (
            <motion.div
                key={index}
                className="flex flex-col items-center justify-center text-center text-lg md:text-xl font-medium bg-gray-100 hover:bg-indigo-100 px-6 py-6 rounded-xl transition-all duration-300 shadow-sm"
                 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ scale: 1.05 }}
             >
          {skillIcons[skill] || <FaTools className="text-indigo-500 text-2xl mb-2" />}
          <span className="mt-2">{skill}</span>
           </motion.div>
           ))}
        </motion.div>
      </motion.div>

      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-12 flex justify-center"
      >
        <NavLink
          to="/skill"
          className="px-6 py-3 rounded-lg font-semibold text-black shadow-lg transition-all duration-300 bg-gradient-to-r from-fuchsia-400 via-slate-300 to-cyan-400 hover:from-purple-500 hover:via-cyan-500 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 text-center hover:scale-105 hover:shadow-xl font-serif hover:text-white"
        >
          Back to Skills
        </NavLink>
      </motion.div>
    </motion.div>
  )
}
