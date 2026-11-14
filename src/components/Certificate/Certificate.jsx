import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { NavLink } from 'react-router-dom';

const certificates = [
{title:"Virtual Internship via FSP (24June - 27Aug 26) - Generative AI",issuer:"IBMMooc",date:"september 2026",image:"/cert16.png"},
{title:"Training on Artificial Intelligence",issuer:"Edunet Foundation",date:"august 2026",image:"/cert17.png"},
{title:"Make Agentic AI work for you",issuer:"IBM SkillsBuild",date:"August 2026",image:"/cert15.png"},
{title:"Unleashing the Power of AI Agents",issuer:"IBM SkillsBuild",date:"August 2026",image:"/cert13.png"},
{title:"Introduction to Retrieval AUgmented Generation",issuer:"IBM SkillsBuild",date:"August 2026",image:"/cert14.png"},
{title:"GenAI Powered Data Analytics Job Simulation",issuer:"Forage",date:"July 2026",image:"/cert9.png"},
{title:"Artificial Intelligence Fundamentals",issuer:"IBM SkillsBuild",date:"July 2026",image:"/cert11.png"},
{title:"Exploratory Data Analysis",issuer:"FutureSkills Prime",date:"July 2026",image:"/cert8.png"},
{title:"Artificial Intelligence Tutorial",issuer:"IBM SkillsBuild",date:"July 2026",image:"/cert10.png"},
{title:"Digital Application Fundamentals ASSESSMENT",issuer:"FutureSkills Prime / Nasscom",date:"July 2026",image:"/daf-assistment.png"},
{title:"Exploratory Data Analysis ASSESSMENT",issuer:"FutureSkills Prime / Nasscom",date:"July 2026",image:"/eda-assistment.png"},
{title:"Getting started with Generative AI",issuer:"IBM SkillsBuild",date:"July 2026",image:"/cert12.png"},
{title:"Digital Application Fundamentals (STEM)",issuer:"Nasscom IT-ITeS SSC",date:"June 2026",image:"/cert6.png"},
{title:"Yuva AI for All",issuer:"Gov Initiative",date:"June 2026",image:"/cert4.png"},
{title:"Agents and Workflow",issuer:"OpenAI Academy",date:"June 2026",image:"/cert5.png"},
{title:"Effective Leadership",issuer:"Deloitte",date:"June 2026",image:"/cert7.png"},
{title:"Secure Verse",issuer:"TechTribe Community",date:"December 2025",image:"/secureverse.jpg"},
{title:"MERN Stack Development",issuer:"Udemy",date:"November 2025",image:"/cert1.jpg"},
{title:"Frontend Development",issuer:"Elite Coder",date:"November 2025",image:"/cert3.png"},
{title:"Data Science",issuer:"1stop",date:"February 2025",image:"/cert2.png"}

];

export const Certificate = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: 'ease-in-out' });
  }, []);

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-teal-400 via-blue-600 to-purple-500 text-white px-6 sm:px-12 py-16 flex flex-col items-center"
      style={{
        backgroundImage: 'url("/bg1.jpg")',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl sm:text-5xl font-extrabold border-b-4 border-white mb-12 text-center"
      >
        Certificates & Achievements
      </motion.h1>

       
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-6xl">
        {certificates.map((cert, index) => (
          <motion.div
            key={index}
            data-aos="zoom-in-up"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="bg-white/10 backdrop-blur-lg border border-white/30 rounded-xl shadow-xl overflow-hidden cursor-pointer hover:shadow-2xl"
            onClick={() => setSelectedCert(cert)}
          >
            <img src={cert.image} alt={cert.title} className="w-full h-48 object-cover" />
            <div className="p-6 text-center">
              <h2 className="text-lg font-bold text-amber-300 mb-2">{cert.title}</h2>
              <p className="text-sm">{cert.issuer} • {cert.date}</p>
            </div>
          </motion.div>
        ))}
      </div>

     
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              className="bg-white rounded-xl overflow-hidden shadow-2xl max-w-3xl w-full mx-4"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedCert.image} alt={selectedCert.title} className="w-full h-auto" />
              <div className="p-6 text-center bg-gradient-to-r from-teal-400 via-blue-600 to-purple-500 text-white">
                <h2 className="text-xl font-bold">{selectedCert.title}</h2>
                <p className="text-sm">{selectedCert.issuer} • {selectedCert.date}</p>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="mt-4 bg-white/20 px-4 py-2 rounded-full hover:bg-white/30 transition"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      
      <motion.button
        whileHover={{ scale: 1.1 }}
        className="px-6 py-3 rounded-lg font-semibold text-black shadow-lg transition-all duration-300 bg-gradient-to-r from-fuchsia-300 via-slate-300 to-cyan-300 hover:from-purple-500 hover:via-cyan-500 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 mt-12"
      >
        <NavLink to='/social' className="text-lg font-semibold">
          Contact
        </NavLink>
      </motion.button>
    </div>
  );
};
