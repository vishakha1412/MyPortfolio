
import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaBrain,
  FaPaintBrush,
  FaCloudUploadAlt,
  FaEllipsisH,
  FaArrowRight,
  FaLayerGroup,
} from "react-icons/fa";

const domains = [
  {
    label: "Web Development",
    path: "web",
    icon: <FaLaptopCode />,
    description: "Building responsive and scalable web applications.",
    color: "from-indigo-400 to-purple-500",
    glow: "group-hover:bg-purple-500/15",
  },
  {
    label: "Coding Languages",
    path: "CodingLanguage",
    icon: <FaCode />,
    description: "Programming languages and problem-solving fundamentals.",
    color: "from-cyan-400 to-blue-500",
    glow: "group-hover:bg-cyan-500/15",
  },
  {
    label: "AI / ML & Data Science",
    path: "ai",
    icon: <FaBrain />,
    description: "Exploring AI, data science and intelligent applications.",
    color: "from-emerald-400 to-teal-500",
    glow: "group-hover:bg-emerald-500/15",
  },
  {
    label: "Design",
    path: "design",
    icon: <FaPaintBrush />,
    description: "Designing intuitive, engaging and aesthetic interfaces.",
    color: "from-pink-400 to-rose-500",
    glow: "group-hover:bg-pink-500/15",
  },
  {
    label: "Deployment",
    path: "deployment",
    icon: <FaCloudUploadAlt />,
    description: "Deploying, hosting and managing modern applications.",
    color: "from-violet-400 to-indigo-500",
    glow: "group-hover:bg-violet-500/15",
  },
  {
    label: "Other Tools",
    path: "Others",
    icon: <FaEllipsisH />,
    description: "Additional tools that support my development workflow.",
    color: "from-slate-400 to-blue-500",
    glow: "group-hover:bg-blue-500/15",
  },
];

export const LandingSkill = () => {
  return (
    <section
      className="relative min-h-screen overflow-hidden bg-[#080b14] px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8 lg:py-20 pt-12 sm:pt-16 lg:pt-20"
      style={{
        backgroundImage: `
          linear-gradient(rgba(8,11,20,0.94), rgba(8,11,20,0.97)),
          url("/bg1.jpg") 
        `,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
 
      <div className="pointer-events-none absolute -left-32 top-20 h-64 w-64 rounded-full bg-purple-600/10 blur-[100px] sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px] sm:h-96 sm:w-96" />

      <div className="relative mx-auto max-w-6xl">

         
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center sm:mb-16  mt-10 "
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/[0.08] px-3 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-purple-300 sm:px-4 sm:text-xs sm:tracking-[0.25em]">
            <FaLayerGroup />
            My Technical Toolkit
          </div>

          <h1 className="mb-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Explore Skills
            <span className="mt-1 block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent sm:inline sm:ml-3">
              by Domain
            </span>
          </h1>

          <p className="mx-auto max-w-2xl px-1 text-sm leading-7 text-gray-400 sm:text-base sm:leading-8 lg:text-lg">
            Technologies, tools and skills I use to build, explore
            and bring ideas to life.
          </p>

         
          <div className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-3 sm:mt-8 sm:gap-5">
            <span className="flex items-center gap-2 text-xs text-gray-400 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-purple-400" />
              Development
            </span>

            <span className="flex items-center gap-2 text-xs text-gray-400 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              Data & AI
            </span>

            <span className="flex items-center gap-2 text-xs text-gray-400 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-pink-400" />
              Design & Tools
            </span>
          </div>
        </motion.div>

     
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.1 },
            },
          }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
        >
          {domains.map((domain, index) => (
            <motion.div
              key={domain.path}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45 },
                },
              }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className="group relative"
            >
              <NavLink
                to={`/skill/${domain.path}`}
                aria-label={`Explore ${domain.label} skills`}
                className="block h-full"
              >
                <div className="relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5 transition-all duration-300 group-hover:border-purple-400/30 group-hover:bg-white/[0.06] sm:p-6 lg:p-8">

                   
                  <div
                    className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full blur-[70px] transition-all duration-500 ${domain.glow}`}
                  />

                  <div className="relative z-10">

                   
                    <div
                      className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br ${domain.color} text-xl text-white transition-transform duration-300 group-hover:scale-110 sm:mb-7 sm:h-14 sm:w-14 sm:rounded-2xl sm:text-2xl`}
                    >
                      {domain.icon}
                    </div>

                   
                    <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-gray-600 sm:mb-3 sm:text-xs sm:tracking-[0.25em]">
                      Domain {String(index + 1).padStart(2, "0")}
                    </p>

                   
                    <h2 className="mb-2 text-lg font-semibold text-gray-100 transition-colors group-hover:text-white sm:mb-3 sm:text-xl lg:text-2xl">
                      {domain.label}
                    </h2>

                    
                    <p className="text-xs leading-6 text-gray-400 sm:text-sm sm:leading-7">
                      {domain.description}
                    </p>

                    
                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 sm:mt-7 sm:pt-5">
                      <span className="text-xs font-medium text-gray-400 transition-colors group-hover:text-purple-300 sm:text-sm">
                        Explore Skills
                      </span>

                      <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] transition-all duration-300 group-hover:border-purple-400/30 group-hover:bg-purple-500/10 sm:h-9 sm:w-9">
                        <FaArrowRight className="text-xs text-gray-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-purple-300 sm:text-sm" />
                      </div>
                    </div>
                  </div>
                </div>
              </NavLink>
            </motion.div>
          ))}
        </motion.div>

       
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-14 sm:mt-20"
        >
          <div className="relative overflow-hidden rounded-2xl border border-purple-400/20 bg-gradient-to-br from-purple-500/[0.08] via-white/[0.03] to-cyan-500/[0.06] px-5 py-9 text-center sm:rounded-3xl sm:px-10 sm:py-12 md:px-12 md:py-14">

          
            <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-64 -translate-x-1/2 rounded-full bg-purple-500/10 blur-[90px] sm:w-80" />

            <div className="relative z-10">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-purple-300 sm:text-xs sm:tracking-[0.3em]">
                Beyond the Tech Stack
              </p>

              <h2 className="mb-4 text-xl font-bold sm:text-3xl">
                See What I've Built
              </h2>

              <p className="mx-auto mb-7 max-w-xl text-xs leading-6 text-gray-400 sm:mb-8 sm:text-sm sm:leading-7 md:text-base">
                Explore my projects and see how I turn technologies
                and ideas into practical applications.
              </p>

              <NavLink
                to="/landingproject"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/10 transition-all duration-300 hover:shadow-purple-500/20 sm:w-auto sm:px-7 sm:py-4"
              >
                Explore My Projects
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </NavLink>
            </div>
          </div>
        </motion.div>

        
        <div className="mt-12 border-t border-white/[0.08] pt-6 text-center sm:mt-16 sm:pt-8">
          <p className="text-xs text-gray-500 sm:text-sm">
            Always learning. Always building. Always improving.
          </p>
        </div>

      </div>
    </section>
  );
};
