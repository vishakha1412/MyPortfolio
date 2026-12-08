
import React from "react";
import { useParams, NavLink } from "react-router-dom";
import { projects } from "./projects";
import { motion } from "framer-motion";
import Swal from "sweetalert2";

import {
  FaGithub,
  FaExternalLinkAlt,
  FaCode,
  FaArrowLeft,
  FaTools,
  FaRocket,
} from "react-icons/fa";

const DomainProjects = () => {
  const { domain } = useParams();

  const filtered = projects.filter((p) => p.domain === domain);

  const underDevProjects = filtered.filter((p) => p.underDevelopment);
  const normalProjects = filtered.filter((p) => !p.underDevelopment);

 
  const handleProjectClick = (link) => {
    if (
      !link ||
      link.trim() === "" ||
      link.toLowerCase().includes("not available")
    ) {
      Swal.fire({
        icon: "info",
        title: "Not Deployed Yet",
        text: "This project is not deployed yet. Stay tuned!",
        background: "#111827",
        color: "#ffffff",
        confirmButtonColor: "#8b5cf6",
      });
    } else {
      window.open(link, "_blank", "noopener,noreferrer");
    }
  };

 
  const ProjectCard = ({ project, index, isUnderDevelopment }) => (
    <motion.div
      key={project.title}
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -5 }}
      className={`group relative flex flex-col w-full min-w-0 h-full overflow-hidden
        rounded-2xl sm:rounded-3xl
        bg-white/[0.04] backdrop-blur-xl border
        ${
          isUnderDevelopment
            ? "border-amber-400/20 hover:border-amber-400/40"
            : "border-white/10 hover:border-purple-400/40"
        }
        transition-all duration-300
        hover:shadow-[0_0_30px_rgba(139,92,246,0.12)]`}
    >
      {/* Project Image */}
      <div className="relative w-full h-44 sm:h-48 lg:h-52 overflow-hidden shrink-0">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080b14] via-black/10 to-transparent" />

        {/* Status Badge */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 max-w-[90%]">
          {isUnderDevelopment ? (
            <span className="flex items-center gap-2 w-fit max-w-full px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold bg-amber-400/10 backdrop-blur-md border border-amber-400/30 text-amber-300">
              <FaTools className="shrink-0" />
              In Development
            </span>
          ) : (
            <span className="flex items-center gap-2 w-fit max-w-full px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold bg-emerald-400/10 backdrop-blur-md border border-emerald-400/30 text-emerald-300">
              <FaRocket className="shrink-0" />
              Completed
            </span>
          )}
        </div>
      </div>

    
      <div className="flex flex-col flex-grow min-w-0 p-4 sm:p-5 lg:p-6">

      
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-100 group-hover:text-purple-300 transition-colors break-words">
          {project.title}
        </h2>

     
        <p className="mt-3 text-sm sm:text-base text-gray-400 leading-relaxed flex-grow break-words">
          {project.description}
        </p>

    
        <div className="mt-5 min-w-0">
          <p className="text-[11px] sm:text-xs uppercase tracking-wider text-gray-500 font-semibold mb-3">
            Tech Stack
          </p>

          <div className="flex flex-wrap gap-2 min-w-0">
            {project.tech.map((tech, i) => (
              <span
                key={i}
                className="max-w-full px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs lg:text-sm
                  bg-purple-500/10 border border-purple-400/10
                  text-purple-300 break-words"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
 
        {!isUnderDevelopment && (
          <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 mt-6 pt-5 border-t border-white/10">

            {/* Live Demo Button */}
            <button
              onClick={() => handleProjectClick(project.link)}
              className="w-full sm:flex-1 min-w-0 flex items-center justify-center gap-2
                px-3 sm:px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold
                bg-gradient-to-r from-purple-500 to-blue-500
                hover:from-purple-400 hover:to-cyan-400
                text-white transition-all duration-300
                hover:shadow-[0_0_20px_rgba(139,92,246,0.25)]"
            >
              <FaExternalLinkAlt className="shrink-0" />
              Live Demo
            </button>

            
            {project.github &&
              project.github.trim() !== "" &&
              !project.github.toLowerCase().includes("not available") && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 min-w-0 flex items-center justify-center gap-2
                    px-3 sm:px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold
                    bg-white/5 border border-white/10
                    hover:bg-white/10 hover:border-white/20
                    text-gray-300 transition-all duration-300"
                >
                  <FaGithub className="shrink-0" />
                  Source Code
                </a>
              )}
          </div>
        )}

      
        {isUnderDevelopment && (
          <div className="mt-6 pt-5 border-t border-white/10">
            <p className="text-xs sm:text-sm text-amber-300/80 flex items-start gap-2">
              <FaTools className="mt-1 shrink-0" />
              Currently being built and improved.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#080b14] text-white">

    
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50 pointer-events-none"
        style={{ backgroundImage: 'url("/bg1.jpg")' }}
      />

      
      <div className="absolute top-0 left-[-10%] w-56 h-56 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-purple-600/20 blur-[100px] sm:blur-[120px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-[-10%] w-56 h-56 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-cyan-500/15 blur-[100px] sm:blur-[120px] rounded-full pointer-events-none" />

    
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">

        
        <div className="flex justify-start mb-7 mt-10 sm:mb-9">
          <NavLink
            to="/landingproject"
            className="group inline-flex items-center gap-2 px-4 sm:px-5 py-2.5
              rounded-xl bg-white/[0.05] border border-white/10
              text-gray-300 text-xs sm:text-sm font-semibold backdrop-blur-md
              hover:bg-purple-500/10 hover:border-purple-400/40
              hover:text-purple-300 transition-all duration-300 "
          >
            <FaArrowLeft className="text-purple-400 transition-transform duration-300 group-hover:-translate-x-1" />
          Back
          </NavLink>
        </div>

        {filtered.length === 0 ? (
          <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-3">

            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
              <FaCode className="text-3xl sm:text-4xl text-purple-400" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-200">
              No Projects Found
            </h2>

            <p className="mt-3 text-gray-400 max-w-md text-sm sm:text-base">
              There are currently no projects available in this domain.
            </p>
          </div>
        ) : (
          <>
            
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10 sm:mb-14 lg:mb-16"
            >
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 mb-5 rounded-full border border-purple-400/20 bg-white/5 backdrop-blur-md">
                <FaCode className="text-purple-400" />
                <span className="text-[11px] sm:text-sm tracking-widest uppercase text-gray-300">
                  Project Showcase
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold capitalize leading-tight break-words">
                {domain}
                <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">
                  {" "}Projects
                </span>
              </h1>

              <p className="mt-4 sm:mt-5 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base md:text-lg px-2">
                A collection of projects, practical implementations and
                experiments in {domain}.
              </p>
            </motion.div>

        
            {underDevProjects.length > 0 && (
              <section className="mb-12 sm:mb-16">

                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-wrap items-center justify-center gap-3 mb-7 sm:mb-8 text-center"
                >
                  <FaTools className="text-amber-400 text-lg sm:text-xl shrink-0" />

                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-amber-300">
                    Currently Under Development
                  </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 items-stretch">
                  {underDevProjects.map((project, index) => (
                    <ProjectCard
                      key={project.title}
                      project={project}
                      index={index}
                      isUnderDevelopment={true}
                    />
                  ))}
                </div>
              </section>
            )}

           
            {normalProjects.length > 0 && (
              <section>

                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-wrap items-center justify-center gap-3 mb-7 sm:mb-8 text-center"
                >
                  <FaRocket className="text-purple-400 text-lg sm:text-xl shrink-0" />

                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-200">
                    Completed Projects
                  </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 items-stretch">
                  {normalProjects.map((project, index) => (
                    <ProjectCard
                      key={project.title}
                      project={project}
                      index={index}
                      isUnderDevelopment={false}
                    />
                  ))}
                </div>
              </section>
            )}

           
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex justify-center mt-12 sm:mt-16"
            >
              <NavLink
                to="/landingproject"
                className="flex items-center justify-center gap-3 px-5 sm:px-6 py-3 rounded-xl
                  bg-white/[0.05] border border-white/10 backdrop-blur-md
                  hover:bg-white/10 hover:border-purple-400/40
                  transition-all duration-300 text-sm sm:text-base font-semibold
                  hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]"
              >
                <FaArrowLeft className="text-purple-400 shrink-0" />
                Back to Project Domains
              </NavLink>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
};

export default DomainProjects;
