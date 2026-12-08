
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaFilePdf,
  FaArrowRight,
  FaBriefcase,
  FaCalendarAlt,
  FaCertificate,
  FaCode,
} from "react-icons/fa";
import { FcBiotech, FcFlashOn, FcMindMap } from "react-icons/fc";

const experiences = [
  {
    icon: <FcMindMap />,
    title: "YuvaIntern Virtual Data Science with Python Apprentice Intern",
    description:
      "Assisted with data collection, cleaning, exploratory analysis, and development of basic machine learning models. Gained hands-on experience in applying Python to real-world data science tasks.",
    date: "July 23, 2026 – August 27, 2026",
    links: [{ label: "Offer Letter", url: "/docs/YuvaAI.pdf" }],
  },
  {
    icon: <FcBiotech />,
    title: "Edunet Foundation Internship – AI SkillsBuild",
    description:
      "Completed a 6-week internship under the Edunet Foundation SkillsBuild Program on Artificial Intelligence. Focused on employability skills, confidence building, and practical exposure to real-world AI applications.",
    date: "July 15, 2026 – August 26, 2026",
    links: [{ label: "Offer Letter", url: "/docs/edunet.pdf" }],
  },
  {
    icon: <FcFlashOn />,
    title: "Wheeltrix Web Development Internship",
    description:
      "Engaged in a 2-month remote internship at Wheeltrix. Worked on hands-on projects to strengthen web design and development skills, emphasizing confidentiality, client trust, and professional growth.",
    date: "June 25, 2026 – August 25, 2026",
    links: [
      { label: "Internship Completion", url: "/docs/wheeltrix-internship.pdf" },
      { label: "Course Completion", url: "/docs/wheeltrix-course.pdf" },
    ],
  },
  {
    icon: <FcMindMap />,
    title: "PBEL Virtual Internship – Generative AI",
    description:
      "Pursued a PBEL Virtual Internship focused on Generative AI. Explored prompt engineering, model fine-tuning, and practical applications of generative models in real-world scenarios.",
    date: "June 2026 – August 2026",
    links: [{ label: "Certificate", url: "/docs/pbel.pdf" }],
  },
  {
    icon: <FcMindMap />,
    title: "Thiranex Data Science Intern",
    description:
      "Contributed to projects involving data cleaning, exploratory data analysis (EDA), data visualization, and foundational machine learning techniques.",
    date: "July 2026 – August 2026",
    links: [{ label: "Certificate", url: "/docs/thiranex.pdf" }],
  },
  {
    icon: <FcFlashOn />,
    title: "IEEE Ignite Volunteer",
    description:
      "Volunteered at IEEE Ignite 2025, a flagship event by IEEE Society. Assisted in event coordination, technical sessions, and community engagement.",
    date: "2025",
  },
  {
    icon: <FcBiotech />,
    title: "Smart India Hackathon (SIH) 2025",
    description:
      "Participated in Smart India Hackathon 2025 as part of a cross-functional team. Collaborated on innovative solutions to real-world problems, applying technical and analytical skills.",
    date: "2025",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const ExperienceCard = ({ experience, index }) => {
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col h-full overflow-hidden
                 rounded-2xl sm:rounded-3xl bg-white/[0.04] backdrop-blur-xl
                 border border-white/10 hover:border-purple-400/30
                 transition-all duration-300
                 hover:shadow-[0_0_30px_rgba(139,92,246,0.12)] "
    >
       
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/[0.04] to-cyan-500/[0.04] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10 p-5 sm:p-6 flex flex-col flex-grow">

       
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center
                          bg-white/5 border border-white/10 text-3xl
                          group-hover:scale-110 transition-transform duration-300">
            {experience.icon}
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-400 text-right">
            <FaCalendarAlt className="text-purple-400 shrink-0" />
            <span>{experience.date}</span>
          </div>
        </div>

        
        <h3 className="text-lg sm:text-xl font-bold text-gray-100 leading-snug group-hover:text-purple-300 transition-colors">
          {experience.title}
        </h3>

       
        <p className="mt-4 text-sm text-gray-400 leading-relaxed flex-grow">
          {experience.description}
        </p>

        
        {experience.links?.length > 0 && (
          <div className="mt-6 pt-5 border-t border-white/10">
            <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-3">
              Documents
            </p>

            <div className="flex flex-col gap-3">
              {experience.links.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-gray-300
                             hover:text-purple-300 transition-colors group/link"
                >
                  <FaFilePdf className="text-red-400 text-lg shrink-0" />
                  <span>{link.label}</span>
                  <FaArrowRight className="text-xs ml-auto opacity-0 group-hover/link:opacity-100 group-hover/link:translate-x-1 transition-all" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const TimelineItem = ({ experience, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="relative flex gap-5 sm:gap-8 pb-12 last:pb-0 pt-12 sm:pt-16 lg:pt-20"
    >
     
      <div className="relative flex flex-col items-center shrink-0">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20
                        border border-purple-400/20 flex items-center justify-center text-2xl z-10">
          {experience.icon}
        </div>

        {index !== experiences.length - 1 && (
          <div className="absolute top-12 bottom-[-12px] w-px bg-gradient-to-b from-purple-400/40 to-cyan-400/10" />
        )}
      </div>

     
      <div className="flex-grow min-w-0">
        <div className="bg-white/[0.04] backdrop-blur-xl border border-white/10
                        rounded-2xl p-5 sm:p-6
                        hover:border-purple-400/30 transition-all duration-300
                        hover:shadow-[0_0_25px_rgba(139,92,246,0.08)]">

          <div className="flex flex-col gap-3">
            <h3 className="text-lg sm:text-xl font-bold text-gray-100 leading-snug">
              {experience.title}
            </h3>

            <div className="flex items-center gap-2 text-xs sm:text-sm text-purple-300">
              <FaCalendarAlt />
              {experience.date}
            </div>
          </div>

          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            {experience.description}
          </p>

          {experience.links?.length > 0 && (
            <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-3">
              {experience.links.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg
                             bg-white/5 border border-white/10
                             hover:bg-white/10 hover:border-purple-400/30
                             text-sm text-gray-300 hover:text-purple-300
                             transition-all duration-300"
                >
                  <FaFilePdf className="text-red-400" />
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const Experience = () => {
  const [view, setView] = useState("grid");

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#080b14] text-white pt-12 sm:pt-16 lg:pt-20">

      
      <div
        className="absolute inset-0 bg-cover bg-center opacity-80"
        style={{ backgroundImage: 'url("/bg-ex.jpg")' }}
      />

     
      <div className="absolute top-0 left-[-10%] w-72 h-72 sm:w-96 sm:h-96 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-[-10%] w-72 h-72 sm:w-96 sm:h-96 bg-cyan-500/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 min-h-screen px-4 py-12 sm:px-8 sm:py-16 lg:px-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full border border-purple-400/20 bg-white/5 backdrop-blur-md">
            <FaBriefcase className="text-purple-400" />
            <span className="text-sm tracking-widest uppercase text-gray-300">
              Professional Journey
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold">
            My
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">
              {" "}Experience
            </span>
          </h1>

          <p className="mt-5 text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
            Internships, volunteering, hackathons and opportunities
            that have shaped my technical journey.
          </p>
        </motion.div>

      
        <div className="flex justify-center mb-10">
          <div className="flex gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
            <button
              onClick={() => setView("grid")}
              className={`px-4 sm:px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300
                ${
                  view === "grid"
                    ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg"
                    : "text-gray-400 hover:text-white"
                }`}
            >
              Grid View
            </button>

            <button
              onClick={() => setView("timeline")}
              className={`px-4 sm:px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300
                ${
                  view === "timeline"
                    ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg"
                    : "text-gray-400 hover:text-white"
                }`}
            >
              Timeline
            </button>
          </div>
        </div>

       
        {view === "grid" ? (
          <motion.div
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-7 max-w-7xl mx-auto"
          >
            {experiences.map((experience, index) => (
              <ExperienceCard
                key={index}
                experience={experience}
                index={index}
              />
            ))}
          </motion.div>
        ) : (
          
          <div className="max-w-4xl mx-auto mt-4">
            {experiences.map((experience, index) => (
              <TimelineItem
                key={index}
                experience={experience}
                index={index}
              />
            ))}
          </div>
        )}

        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mt-14 sm:mt-16"
        >
          <NavLink
            to="/certificate"
            className="group flex items-center justify-center gap-3 w-full sm:w-auto
                       px-6 sm:px-8 py-3.5 rounded-xl
                       bg-white/[0.05] border border-white/10 backdrop-blur-md
                       hover:bg-white/10 hover:border-purple-400/40
                       transition-all duration-300 font-semibold text-sm sm:text-base
                       hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]"
          >
            <FaCertificate className="text-purple-400 text-lg" />
            Explore My Certifications
            <FaArrowRight className="text-purple-400 group-hover:translate-x-2 transition-transform duration-300" />
          </NavLink>
        </motion.div>

       
        <div className="mt-12 text-center text-xs sm:text-sm text-gray-600">
          Experiences that turn learning into growth.
        </div>
      </div>
    </div>
  );
};
