
import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { Intro } from "../components/Intro/Intro";
import TechAnimation from "./components/TechAnimation";
import { Miniprojects } from "./components/Miniprojects";
import { Connection } from "./components/Connection";
import {
  FaArrowRight,
  FaUser,
  FaBriefcase,
  FaCode,
  FaCertificate,
  FaLaptopCode,
} from "react-icons/fa";

const routes = [
  {
    name: "About Me",
    description: "Get to know my journey and background",
    link: "/about",
    icon: <FaUser />,
    color: "from-purple-500 to-indigo-500",
  },
  {
    name: "Experience",
    description: "Explore my internships and activities",
    link: "/experience",
    icon: <FaBriefcase />,
    color: "from-cyan-500 to-blue-500",
  },
  {
    name: "Projects",
    description: "See what I've been building",
    link: "/landingproject",
    icon: <FaCode />,
    color: "from-pink-500 to-purple-500",
  },
  {
    name: "Certificates",
    description: "Explore my learning achievements",
    link: "/certificate",
    icon: <FaCertificate />,
    color: "from-indigo-500 to-cyan-500",
  },
  {
    name: "Skills",
    description: "Discover my technical skill set",
    link: "/skill",
    icon: <FaLaptopCode />,
    color: "from-violet-500 to-pink-500",
  },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

export const Home = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080b14]  text-white">

    
      <div
        className="fixed inset-0 bg-cover bg-center opacity-[0.60] pointer-events-none"
        style={{ backgroundImage: 'url("/bg1.jpg")' }}
      />

     
      <div className="absolute top-[500px] left-[-150px] w-96 h-96 rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-[1200px] right-[-150px] w-96 h-96 rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none" />

      <div className="relative z-10">

     
        <Intro />

      
        <section className="py-12 sm:py-16">
          <TechAnimation />
        </section>

       
        <section
          id="about"
          className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20"
        >
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] backdrop-blur-xl p-6 sm:p-10 lg:p-14"
          >

          
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] items-center gap-10">

             
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-400/20 bg-purple-500/10 text-purple-300 text-sm mb-6">
                  <FaUser />
                  A Little About Me
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  Curious Mind.
                  <span className="block mt-2 bg-gradient-to-r from-purple-400 via-pink-300 to-cyan-400 bg-clip-text text-transparent">
                    Creative Developer.
                  </span>
                </h2>

                <p className="mt-6 text-gray-400 text-sm sm:text-base leading-8 max-w-2xl">
                  I'm Vishakha Sharma, a third-year Computer Science student
                  specializing in Data Science. I enjoy building responsive
                  web applications and creating meaningful digital experiences.
                  I'm also exploring Generative AI, RAG and agent-based systems
                  through hands-on projects.
                </p>

                <p className="mt-4 text-gray-400 text-sm sm:text-base leading-8 max-w-2xl">
                  I believe in learning by building, experimenting with new
                  technologies and continuously improving my skills.
                </p>

                <NavLink
                  to="/about"
                  className="group inline-flex items-center gap-3 mt-8 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:scale-105 transition-all duration-300"
                >
                  More About Me
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </NavLink>
              </div>

            
              <div className="relative flex justify-center">
                <div className="absolute w-56 h-56 sm:w-64 sm:h-64 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 blur-3xl rounded-full" />

                <div className="relative w-full max-w-sm rounded-2xl border border-white/10 bg-[#101522]/80 p-7 sm:p-8 backdrop-blur-xl">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white text-2xl shadow-lg shadow-purple-500/20">
                    <FaLaptopCode />
                  </div>

                  <h3 className="text-2xl font-bold mt-6">
                    Learn. Build. Grow.
                  </h3>

                  <p className="text-gray-400 text-sm mt-3 leading-7">
                    Exploring technology through practical projects and
                    continuous learning.
                  </p>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {["React", "Python", "AI", "FastAPI"].map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg text-xs text-purple-200 bg-purple-500/10 border border-purple-400/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </section>

       
        <section className="py-12 sm:py-16">
          <Miniprojects />
        </section>
 
        <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">

          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 text-cyan-300 text-sm mb-5">
              Explore My Portfolio
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              Discover More
              <span className="block mt-2 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                About My Work
              </span>
            </h2>

            <p className="text-gray-400 mt-5 max-w-xl mx-auto text-sm sm:text-base leading-7">
              Explore my technical skills, projects, experiences and
              achievements.
            </p>
          </motion.div>

          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {routes.map((item, index) => (
              <motion.div
                key={item.link}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -7 }}
              >
                <NavLink
                  to={item.link}
                  className="group flex items-center gap-4 h-full p-5 sm:p-6 rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-lg hover:bg-white/[0.07] hover:border-purple-400/30 transition-all duration-300"
                >
                  <div
                    className={`w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white text-xl shadow-lg`}
                  >
                    {item.icon}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold text-lg group-hover:text-purple-300 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-gray-500 text-xs sm:text-sm mt-1">
                      {item.description}
                    </p>
                  </div>

                  <FaArrowRight className="text-gray-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all shrink-0" />
                </NavLink>
              </motion.div>
            ))}
          </div>
        </section>

       
        <section className="py-12 sm:py-16">
          <Connection />
        </section>

      </div>
    </main>
  );
};
