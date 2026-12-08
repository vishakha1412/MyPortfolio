
import React, { useState } from "react";
import { useParams, NavLink } from "react-router-dom";
import { skillByDomain } from "./SkillData";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaTools,
  FaCode,
  FaBrain,
  FaLaptopCode,
  FaPaintBrush,
  FaCloudUploadAlt,
  FaArrowLeft,
  FaArrowRight,
  FaLayerGroup,
  FaSearch,
  FaTimes,
} from "react-icons/fa";
import skillIcons from "./SkillIcons";

export const SkillPage = () => {
  const { domain } = useParams();
  const skills = skillByDomain[domain] || [];

  const [searchTerm, setSearchTerm] = useState("");

  const domainDetails = {
    web: {
      icon: <FaLaptopCode />,
      description: "Building responsive, modern and interactive web experiences.",
      color: "from-cyan-400 to-blue-500",
    },
    CodingLanguage: {
      icon: <FaCode />,
      description:
        "Languages and programming fundamentals powering my development journey.",
      color: "from-violet-400 to-purple-500",
    },
    ai: {
      icon: <FaBrain />,
      description:
        "Exploring intelligent systems, generative AI and agentic applications.",
      color: "from-fuchsia-400 to-pink-500",
    },
    design: {
      icon: <FaPaintBrush />,
      description:
        "Creating clean, intuitive and visually engaging interfaces.",
      color: "from-orange-400 to-rose-500",
    },
    deployment: {
      icon: <FaCloudUploadAlt />,
      description:
        "Tools and platforms for deploying and managing applications.",
      color: "from-emerald-400 to-teal-500",
    },
    Others: {
      icon: <FaTools />,
      description:
        "Additional tools and technologies in my development toolkit.",
      color: "from-indigo-400 to-blue-500",
    },
  };

  const details = domainDetails[domain] || domainDetails.Others;
 
  const filteredSkills = skills.filter((skill) =>
    skill.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: "easeOut" },
    },
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#080b14] px-5 py-20 text-white p-25 sm:px-6 lg:px-8">
 
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-60 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">

         
        <NavLink
          to="/skill"
          className="group mb-7 mt-10 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-gray-300 transition-all duration-300 hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-white"
        >
          <FaArrowLeft className="transition-transform group-hover:-translate-x-1" />
          Back to Skills
        </NavLink>

        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div
            className={`mb-7 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${details.color} text-3xl text-white shadow-lg shadow-purple-500/10`}
          >
            {details.icon}
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-purple-400">
            My Expertise / Technology Stack
          </p>

          <h1 className="mb-5 text-4xl font-bold capitalize tracking-tight sm:text-6xl">
            {domain.replace(/([a-z])([A-Z])/g, "$1 $2")}{" "}
            <span
              className={`bg-gradient-to-r ${details.color} bg-clip-text text-transparent`}
            >
              Skills
            </span>
          </h1>

          <p className="max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            {details.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-gray-400">
            <span className="flex items-center gap-2">
              <FaLayerGroup className="text-purple-400" />
              {skills.length} Technologies
            </span>
            <span className="h-1 w-1 rounded-full bg-gray-600" />
            <span>Continuous Learning & Growth</span>
          </div>
        </motion.div>

        
        <div className="mb-10 h-px w-full bg-gradient-to-r from-purple-500/40 via-white/10 to-transparent" />
 
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">
              Technologies I Work With
            </p>
            <h2 className="text-2xl font-semibold sm:text-3xl">
              My Tech Stack
            </h2>
          </div>
          <span className="hidden text-sm text-gray-500 sm:block">
            Explore my toolkit
          </span>
        </div>

         
        <div className="mb-10">
          <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-all duration-300 focus-within:border-purple-400/50 focus-within:bg-white/[0.06] focus-within:shadow-lg focus-within:shadow-purple-500/5">
            <FaSearch className="shrink-0 text-gray-500 transition-colors group-focus-within:text-purple-400" />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search a skill... (e.g. React, Python, SQL)"
              aria-label="Search skills"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500 sm:text-base"
            />

            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
                className="shrink-0 rounded-lg p-2 text-gray-500 transition hover:bg-white/10 hover:text-white"
              >
                <FaTimes />
              </button>
            )}
          </div>

          <p className="mt-3 text-xs text-gray-500">
            Showing {filteredSkills.length} of {skills.length} technologies
          </p>
        </div>

        
        <AnimatePresence mode="wait">
          {filteredSkills.length > 0 ? (
            <motion.div
              key={searchTerm || "all"}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
            >
              {filteredSkills.map((skill, index) => (
                <motion.div
                  key={skill}
                  variants={cardVariants}
                  whileHover={{ y: -7, scale: 1.025 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5 transition-colors duration-300 hover:border-purple-400/40 hover:bg-white/[0.07] sm:p-7"
                >
                   
                  <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-purple-500/0 blur-3xl transition-all duration-500 group-hover:bg-purple-500/20" />

                  <div className="relative z-10">
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-2xl text-purple-300 transition-all duration-300 group-hover:border-purple-400/30 group-hover:bg-purple-500/15 group-hover:text-white">
                      {skillIcons[skill] || <FaTools />}
                    </div>

                    <h3 className="text-sm font-semibold text-gray-200 transition-colors group-hover:text-white sm:text-base">
                      {skill}
                    </h3>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-gray-600">
                        Technology {String(index + 1).padStart(2, "0")}
                      </span>
                      <FaArrowRight className="text-xs text-gray-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-purple-400" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-12 text-center"
            >
              <FaSearch className="mx-auto mb-5 text-4xl text-gray-500" />

              <h3 className="mb-3 text-xl font-semibold">
                No skills found
              </h3>

              <p className="mb-6 text-gray-400">
                No technology matches "{searchTerm}". Try another keyword.
              </p>

              <button
                onClick={() => setSearchTerm("")}
                className="rounded-xl bg-purple-500/10 px-5 py-3 text-sm font-medium text-purple-300 transition hover:bg-purple-500/20"
              >
                Clear Search
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 border-t border-white/[0.08] pt-8 text-center"
        >
          <p className="text-sm text-gray-500">
            Always learning. Always building. Always improving.
          </p>
        </motion.div>

      </div>
    </section>
  );
};
