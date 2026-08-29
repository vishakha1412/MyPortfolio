import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FcBiotech, FcFlashOn, FcMindMap } from "react-icons/fc";
import { motion } from "framer-motion";
import { FaFilePdf } from "react-icons/fa"; 

const experiences = [
  {
    icon: <FcMindMap />,
    title: "YuvaIntern Virtual Data Science with Python Apprentice Intern",
    description: " Assisted with data collection, cleaning, exploratory analysis, and development of basic machine learning models. Gained hands-on experience in applying Python to real-world data science tasks.",
    date: "July 23, 2026 – August 27, 2026",
    links: [{ label: "Offer Letter", url: "/docs/YuvaAI.pdf" }]
  },
  {
    icon: <FcBiotech />,
    title: "Edunet Foundation Internship – AI SkillsBuild",
    description: "Completed a 6-week internship under the Edunet Foundation SkillsBuild Program on Artificial Intelligence. Focused on employability skills, confidence building, and practical exposure to real-world AI applications.",
    date: "July 15, 2026 – August 26, 2026",
    links: [{ label: "Offer Letter", url: "/docs/edunet.pdf" }]
  },
  {
    icon: <FcFlashOn />,
    title: "Wheeltrix Web Development Internship",
    description: "Engaged in a 2-month remote internship at Wheeltrix starting June 25, 2026. Worked on hands-on projects to strengthen web design and development skills, emphasizing confidentiality, client trust, and professional growth.",
    date: "June 25, 2026 – August 25, 2026",
    links: [
      { label: "Internship Completion", url: "/docs/wheeltrix-internship.pdf" },
      { label: "Course Completion", url: "/docs/wheeltrix-course.pdf" }
    ]
  },
  {
    icon: <FcMindMap />,
    title: "PBEL Virtual Internship – Generative AI",
    description: "Pursued a PBEL Virtual Internship focused on Generative AI. Explored prompt engineering, model fine-tuning, and practical applications of generative models in real-world scenarios.",
    date: "June 2026 – August 2026",
    links: [{ label: "Certificate", url: "/docs/pbel.pdf" }]
  },
  {
    icon: <FcMindMap />,
    title: "Thiranex Data Science Intern",
    description: "Contributed to projects involving data cleaning, exploratory data analysis (EDA), data visualization, and foundational machine learning techniques.",
    date: "July 2026 – August 2026",
    links: [{ label: "Certificate", url: "/docs/thiranex.pdf" }]
  },
  {
    icon: <FcFlashOn />,
    title: "IEEE Ignite Volunteer",
    description: "Volunteered at IEEE Ignite 2025, a flagship event by IEEE Society. Assisted in event coordination, technical sessions, and community engagement.",
    date: "2025"
  },
  {
    icon: <FcBiotech />,
    title: "Smart India Hackathon (SIH) 2025",
    description: "Participated in Smart India Hackathon 2025 as part of a cross-functional team. Collaborated on innovative solutions to real-world problems, applying technical and analytical skills.",
    date: "2025"
  }
];

const ExperienceCard = ({ icon, title, description, delay, links }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ scale: 1.05 }}
    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-lg max-w-sm cursor-pointer"
  >
    <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
      {icon} {title}
    </h3>
    <p className="text-white/90 text-sm leading-relaxed">{description}</p>
    {links && (
      <div className="flex flex-col gap-2 mt-3">
        {links.map((l, i) => (
          <a
            key={i}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm text-red-300 hover:text-red-500"
          >
            <FaFilePdf className="w-5 h-5" /> {l.label}
          </a>
        ))}
      </div>
    )}
  </motion.div>
);

const TimelineItem = ({ icon, title, description, date, index, links }) => (
  <motion.div
    initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, delay: index * 0.3 }}
    className={`mb-12 flex ${index % 2 === 0 ? "justify-start" : "justify-end"} w-full`}
  >
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-lg max-w-sm">
      <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
        {icon} {title}
      </h3>
      <p className="text-white/90 text-sm leading-relaxed">{description}</p>
      <span className="block mt-3 text-xs text-white/70 font-mono">{date}</span>
      {links && (
        <div className="flex flex-col gap-2 mt-2">
          {links.map((l, i) => (
            <a
              key={i}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-red-300 hover:text-red-500"
            >
              <FaFilePdf className="w-5 h-5" /> {l.label}
            </a>
          ))}
        </div>
      )}
    </div>
  </motion.div>
);

export const Experience = () => {
  const [view, setView] = useState("grid"); 

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-teal-400 via-blue-600 to-teal-400 px-6 py-12 text-white"
      style={{
        backgroundImage: 'url("/bg-ex.jpg")',
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <motion.h2
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-3xl font-bold mb-8"
      >
        💼 Experience
      </motion.h2>

      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setView("grid")}
          className={`px-4 py-2 rounded-lg font-semibold ${
            view === "grid" ? "bg-white text-black" : "bg-black/30 text-white"
          }`}
        >
          Grid View
        </button>
        <button
          onClick={() => setView("timeline")}
          className={`px-4 py-2 rounded-lg font-semibold ${
            view === "timeline" ? "bg-white text-black" : "bg-black/30 text-white"
          }`}
        >
          Timeline View
        </button>
      </div>

      {view === "grid" ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp, index) => (
            <ExperienceCard
              key={index}
              icon={exp.icon}
              title={exp.title}
              description={exp.description}
              delay={index * 0.3}
              links={exp.links}
            />
          ))}
        </div>
      ) : (
        <div className="relative w-full max-w-4xl">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-4 border-white/30"></div>
          {experiences.map((exp, index) => (
            <TimelineItem
              key={index}
              icon={exp.icon}
              title={exp.title}
              description={exp.description}
              date={exp.date}
              index={index}
              links={exp.links}
            />
          ))}
        </div>
      )}

           <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="px-4 py-2 rounded-lg font-semibold text-black shadow-lg transition-all duration-300 bg-gradient-to-r from-fuchsia-300 via-slate-300 to-cyan-300 hover:from-purple-500 hover:via-cyan-500 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 m-2 min-w-md max-md:min-w-full text-center hover:shadow-xl font-serif hover:text-white mt-10"
      >
        <NavLink to="/certificate" className="text-lg font-semibold">
          Explore my Certification
        </NavLink>
      </motion.button>
    </div>
  );
};