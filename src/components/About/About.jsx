
import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaBrain,
  FaDownload,
  FaArrowRight,
  FaCode,
} from "react-icons/fa";

export const About = () => {
  const infoCards = [
    {
      title: "Education",
      icon: <FaGraduationCap />,
      description: (
        <>
          B.Tech in Computer Science
          <br />
          JSS Academy of Technical Education
          <br />
          <span className="text-gray-400">2024 – 2028</span>
        </>
      ),
      color: "from-purple-500 to-blue-500",
    },
    {
      title: "Tech Stack",
      icon: <FaLaptopCode />,
      description: (
        <>
          MERN Stack
          <br />
          MongoDB, Express, React, Node.js
          <br />
          APIs & Git
        </>
      ),
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Current Focus",
      icon: <FaBrain />,
      description: (
        <>
          Generative AI
          <br />
          Multi-Agent Systems
          <br />
          Real-world Project Building
        </>
      ),
      color: "from-fuchsia-500 to-purple-500",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#080b14] text-white pt-12 sm:pt-16 lg:pt-20">

    
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url("/bg1.jpg")' }}
      />

    
      <div className="absolute top-0 left-[-10%] w-72 h-72 sm:w-96 sm:h-96 bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-[-10%] w-72 h-72 sm:w-96 sm:h-96 bg-cyan-500/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 min-h-screen px-4 py-12 sm:px-8 sm:py-16 lg:px-16">

       
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full border border-purple-400/20 bg-white/5 backdrop-blur-md">
            <FaCode className="text-purple-400" />
            <span className="text-sm tracking-widest uppercase text-gray-300">
              Get to Know Me
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold">
            About
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">
              {" "}Me
            </span>
          </h1>

          <p className="mt-5 text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
            A little about my journey, interests and what I'm building.
          </p>
        </motion.div>

        
        <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-8 max-w-6xl mx-auto">

      
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative flex-shrink-0"
          >
           
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-cyan-500/30 blur-2xl rounded-3xl" />

            <div className="relative p-2 rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl">
              <img
                src="/vish.jpg"
                alt="Profile"
                className="w-64 sm:w-72 lg:w-80 h-auto object-cover rounded-2xl
                           transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </motion.div>

       
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="w-full max-w-2xl flex flex-col justify-center
                       bg-white/[0.04] backdrop-blur-xl border border-white/10
                       rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10
                       hover:border-purple-400/20 transition-all duration-300"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                I'm Vishakha Sharma.
              </span>
            </h2>

            <p className="text-lg sm:text-xl font-semibold text-gray-200 mb-5">
              I build products, not just projects.
            </p>

            <div className="space-y-4 text-gray-400 text-sm sm:text-base leading-relaxed">
              <p>
                I'm a third-year B.Tech student focused on full-stack
                development, building applications that are functional,
                scalable and user-focused.
              </p>

              <p>
                I've worked on projects involving real-world features like
                authentication, APIs and responsive interfaces, while
                continuously improving my problem-solving and development
                workflow.
              </p>

              <p>
                Currently, I'm exploring Generative AI and multi-agent
                systems, learning how intelligent workflows can be
                integrated into modern applications.
              </p>
            </div>

          
            <motion.a
              href="/VishakhaResume.pdf"
              download
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 inline-flex items-center justify-center gap-3 w-full sm:w-fit
                         px-6 py-3.5 rounded-xl font-semibold text-white
                         bg-gradient-to-r from-purple-500 to-blue-500
                         hover:from-purple-400 hover:to-cyan-400
                         transition-all duration-300
                         hover:shadow-[0_0_25px_rgba(139,92,246,0.25)]"
            >
              <FaDownload />
              Download Resume
            </motion.a>
          </motion.div>
        </div>

    
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 mt-12 sm:mt-16 max-w-6xl mx-auto"
        >
          {infoCards.map((card, index) => (
            <motion.div
              key={card.title}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl sm:rounded-3xl
                         bg-white/[0.04] backdrop-blur-xl border border-white/10
                         hover:border-purple-400/30
                         transition-all duration-300
                         hover:shadow-[0_0_30px_rgba(139,92,246,0.12)]
                         p-6 sm:p-8 text-center"
            >
              
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/[0.04] to-cyan-500/[0.04] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">

              
                <div
                  className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center
                              bg-gradient-to-br ${card.color}
                              text-white text-3xl shadow-lg
                              group-hover:scale-110 transition-transform duration-300`}
                >
                  {card.icon}
                </div>

               
                <h2 className="text-xl sm:text-2xl font-bold text-gray-100 mt-5 mb-4">
                  {card.title}
                </h2>

              
                <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

     
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mt-14 sm:mt-16"
        >
          <NavLink
            to="/skill"
            className="group flex items-center justify-center gap-3 w-full sm:w-auto
                       px-6 sm:px-8 py-3.5 rounded-xl
                       bg-white/[0.05] border border-white/10 backdrop-blur-md
                       hover:bg-white/10 hover:border-purple-400/40
                       transition-all duration-300 font-semibold text-sm sm:text-base
                       hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]"
          >
            Explore My Skills
            <FaArrowRight className="text-purple-400 group-hover:translate-x-2 transition-transform duration-300" />
          </NavLink>
        </motion.div>

      
        <div className="mt-12 text-center text-xs sm:text-sm text-gray-600">
          Always learning. Always building.
        </div>

      </div>
    </div>
  );
};
