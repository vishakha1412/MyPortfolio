
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";
import {
  FaCertificate,
  FaSearch,
  FaTimes,
  FaArrowRight,
  FaAward,
} from "react-icons/fa";

const certificates = [
  { title: "Virtual Internship via FSP (24June - 27Aug 26) - Generative AI", issuer: "IBMMooc", date: "September 2026", image: "/cert16.png" },
  { title: "Training on Artificial Intelligence", issuer: "Edunet Foundation", date: "August 2026", image: "/cert17.png" },
  { title: "Make Agentic AI work for you", issuer: "IBM SkillsBuild", date: "August 2026", image: "/cert15.png" },
  { title: "Unleashing the Power of AI Agents", issuer: "IBM SkillsBuild", date: "August 2026", image: "/cert13.png" },
  { title: "Introduction to Retrieval Augmented Generation", issuer: "IBM SkillsBuild", date: "August 2026", image: "/cert14.png" },
  { title: "GenAI Powered Data Analytics Job Simulation", issuer: "Forage", date: "July 2026", image: "/cert9.png" },
  { title: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild", date: "July 2026", image: "/cert11.png" },
  { title: "Exploratory Data Analysis", issuer: "FutureSkills Prime", date: "July 2026", image: "/cert8.png" },
  { title: "Artificial Intelligence Tutorial", issuer: "IBM SkillsBuild", date: "July 2026", image: "/cert10.png" },
  { title: "Digital Application Fundamentals Assessment", issuer: "FutureSkills Prime / Nasscom", date: "July 2026", image: "/daf-assistment.png" },
  { title: "Exploratory Data Analysis Assessment", issuer: "FutureSkills Prime / Nasscom", date: "July 2026", image: "/eda-assistment.png" },
  { title: "Getting Started with Generative AI", issuer: "IBM SkillsBuild", date: "July 2026", image: "/cert12.png" },
  { title: "Digital Application Fundamentals (STEM)", issuer: "Nasscom IT-ITeS SSC", date: "June 2026", image: "/cert6.png" },
  { title: "Yuva AI for All", issuer: "Gov Initiative", date: "June 2026", image: "/cert4.png" },
  { title: "Agents and Workflow", issuer: "OpenAI Academy", date: "June 2026", image: "/cert5.png" },
  { title: "Effective Leadership", issuer: "Deloitte", date: "June 2026", image: "/cert7.png" },
  { title: "Secure Verse", issuer: "TechTribe Community", date: "December 2025", image: "/secureverse.jpg" },
  { title: "MERN Stack Development", issuer: "Udemy", date: "November 2025", image: "/cert1.jpg" },
  { title: "Frontend Development", issuer: "Elite Coder", date: "November 2025", image: "/cert3.png" },
  { title: "Data Science", issuer: "1stop", date: "February 2025", image: "/cert2.png" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const CertificateCard = ({ cert, index, onClick }) => (
  <motion.div
    variants={cardVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    whileHover={{ y: -7 }}
    onClick={onClick}
    className="group cursor-pointer rounded-2xl overflow-hidden border border-white/10 bg-white/[0.04] backdrop-blur-xl hover:border-purple-400/40 transition-all duration-300 shadow-lg hover:shadow-purple-500/10"
  >
    <div className="relative overflow-hidden h-48 sm:h-52 bg-[#111827]">
      <img
        src={cert.image}
        alt={cert.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#080b14]/80 via-transparent to-transparent" />

      <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md border border-white/10 rounded-full p-2 text-purple-300">
        <FaCertificate />
      </div>

      <div className="absolute bottom-3 left-4 right-4">
        <span className="text-xs text-purple-200 bg-purple-500/20 border border-purple-400/20 px-3 py-1 rounded-full">
          {cert.date}
        </span>
      </div>
    </div>

    <div className="p-5 sm:p-6">
      <h2 className="text-base sm:text-lg font-semibold text-white group-hover:text-purple-300 transition-colors line-clamp-2 min-h-[3rem]">
        {cert.title}
      </h2>

      <p className="text-sm text-gray-400 mt-3 flex items-center gap-2">
        <FaAward className="text-cyan-400 shrink-0" />
        <span className="truncate">{cert.issuer}</span>
      </p>

      <div className="mt-5 flex items-center justify-between text-sm text-purple-300">
        <span>View Certificate</span>
        <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  </motion.div>
);

export const Certificate = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [search, setSearch] = useState("");

  const filteredCertificates = certificates.filter((cert) =>
    `${cert.title} ${cert.issuer} ${cert.date}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

 
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  
  useEffect(() => {
    document.body.style.overflow = selectedCert ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedCert]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080b14] text-white pt-12 sm:pt-16 lg:pt-20">

     
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: 'url("/bg1.jpg")' }}
      />

 
      <div className="absolute top-0 left-[-10%] w-72 h-72 sm:w-96 sm:h-96 bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-[-10%] w-72 h-72 sm:w-96 sm:h-96 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 px-4 sm:px-8 lg:px-12 py-16 sm:py-20">
 
        <div className="max-w-5xl mx-auto text-center mb-12 sm:mb-16">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-400/20 bg-purple-500/10 text-purple-300 text-sm mb-6"
          >
            <FaCertificate />
            Learning & Achievements
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight"
          >
            Certificates &
            <span className="block mt-2 bg-gradient-to-r from-purple-400 via-pink-300 to-cyan-400 bg-clip-text text-transparent">
              Achievements
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-5 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed"
          >
            A collection of certifications, training programs, internships,
            assessments and learning milestones reflecting my continuous growth.
          </motion.p>
        </div>

        {/* Certificate count and search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto mb-10"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-5">

            <div className="flex items-center gap-3 text-gray-300">
              <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-400/20">
                <FaAward className="text-purple-400 text-xl" />
              </div>

              <div>
                <p className="text-2xl font-bold text-white">
                  {filteredCertificates.length}
                </p>
                <p className="text-sm text-gray-400">
                  {search ? "Matching certificates" : "Certificates & milestones"}
                </p>
              </div>
            </div>

            <div className="relative w-full sm:w-80">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search certificates..."
                className="w-full pl-11 pr-10 py-3 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-lg text-white placeholder-gray-500 outline-none focus:border-purple-400/50 focus:ring-1 focus:ring-purple-400/30 transition-all"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  aria-label="Clear search"
                >
                  <FaTimes />
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Certificates Grid */}
        <div className="max-w-6xl mx-auto">

          {filteredCertificates.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7"
            >
              {filteredCertificates.map((cert, index) => (
                <CertificateCard
                  key={cert.title}
                  cert={cert}
                  index={index}
                  onClick={() => setSelectedCert(cert)}
                />
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-20 rounded-2xl border border-white/10 bg-white/[0.03]">
              <FaSearch className="text-4xl text-gray-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-300">
                No certificates found
              </h3>
              <p className="text-gray-500 mt-2">
                Try searching with a different keyword.
              </p>
            </div>
          )}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-gray-400 mb-5">
            Want to connect or collaborate?
          </p>

          <NavLink
            to="/social"
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:scale-105 transition-all duration-300"
          >
            Let's Connect
            <FaArrowRight />
          </NavLink>
        </motion.div>
      </div>

     
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            key="certificate-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[95vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#101522] shadow-2xl shadow-purple-900/20"
            >
             
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-3 right-3 z-20 p-3 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-purple-500 transition-colors"
                aria-label="Close certificate preview"
              >
                <FaTimes />
              </button>

           
              <div className="bg-black/30 flex items-center justify-center p-2 sm:p-5">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-h-[65vh] max-w-full object-contain rounded-lg"
                />
              </div>

              
              <div className="p-5 sm:p-7 border-t border-white/10">
                <h2 className="text-lg sm:text-2xl font-bold text-white">
                  {selectedCert.title}
                </h2>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-4 text-sm text-gray-400">
                  <span className="flex items-center gap-2">
                    <FaAward className="text-purple-400" />
                    {selectedCert.issuer}
                  </span>

                  <span className="text-cyan-300">
                    {selectedCert.date}
                  </span>
                </div>

                <button
                  onClick={() => setSelectedCert(null)}
                  className="mt-6 px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-gray-300 transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
