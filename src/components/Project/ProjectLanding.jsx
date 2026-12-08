
import React from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { domains } from "./domain";
import { motion } from "framer-motion";
import { FaArrowRight, FaFolderOpen, FaRocket } from "react-icons/fa";

const ProjectLanding = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#080b14] text-white pt-12 sm:pt-16 lg:pt-20">

     
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: 'url("/bg1.jpg")' }}
      />

     
      <div className="absolute top-0 left-[-10%] w-72 h-72 sm:w-96 sm:h-96 bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-[-10%] w-72 h-72 sm:w-96 sm:h-96 bg-cyan-500/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 min-h-screen flex flex-col px-4 py-12 sm:px-8 sm:py-16 lg:px-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full border border-purple-400/20 bg-white/5 backdrop-blur-md">
            <FaFolderOpen className="text-purple-400" />
            <span className="text-sm tracking-widest uppercase text-gray-300">
              My Portfolio
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
            Explore Projects
            <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">
              {" "}by Domain
            </span>
          </h1>

          <p className="mt-5 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
            Explore my projects, experiments and practical implementations
            across different areas of technology.
          </p>
        </motion.div>

     
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 lg:gap-8 max-w-5xl mx-auto w-full"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
        >
          {domains.map(({ name, icon, color, description }, index) => (
            <motion.button
              key={name}
              onClick={() => navigate(`/projects/${name}`)}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="group relative w-full text-left rounded-2xl sm:rounded-3xl p-6 sm:p-8
                         bg-white/[0.04] backdrop-blur-xl border border-white/10
                         hover:border-purple-400/40 transition-all duration-300
                         hover:shadow-[0_0_30px_rgba(139,92,246,0.12)]
                         overflow-hidden"
            >
           
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/[0.04] to-cyan-500/[0.04] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">

              
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center
                                text-3xl sm:text-4xl bg-gradient-to-br ${color}
                                shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    {icon}
                  </div>

                  <span className="text-xs sm:text-sm text-gray-600 font-mono">
                    0{index + 1}
                  </span>
                </div>

              
                <h2 className="text-xl sm:text-2xl font-bold text-gray-100 group-hover:text-white transition-colors">
                  {name}
                </h2>

                
                <p className="mt-3 text-sm sm:text-base text-gray-400 leading-relaxed">
                  {description}
                </p>

                
                <div className="flex items-center gap-2 mt-6 text-sm font-medium text-purple-300 group-hover:text-cyan-300 transition-colors">
                  Explore Projects
                  <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>

      
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-14 sm:mt-16 flex justify-center"
        >
          <NavLink
            to="/experience"
            className="group flex flex-wrap justify-center items-center gap-3 px-6 sm:px-8 py-3.5
                       rounded-xl border border-white/10 bg-white/[0.05] backdrop-blur-md
                       hover:bg-white/10 hover:border-purple-400/40
                       transition-all duration-300 text-sm sm:text-base font-semibold
                       hover:shadow-[0_0_25px_rgba(139,92,246,0.15)]"
          >
            <FaRocket className="text-purple-400 group-hover:-translate-y-1 transition-transform" />
            Explore My Experience
            <FaArrowRight className="text-gray-400 group-hover:translate-x-1 transition-transform" />
          </NavLink>
        </motion.div>

        
        <div className="mt-12 text-center text-xs sm:text-sm text-gray-600">
          Built with creativity, curiosity & continuous learning.
        </div>

      </div>
    </div>
  );
};

export default ProjectLanding;
