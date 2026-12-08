
import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaLinkedin,
  FaInstagram,
  FaGithub,
  FaEnvelope,
  FaArrowUpRightFromSquare,
  FaArrowLeft,
} from "react-icons/fa6";

export const Social = () => {
  const socialLinks = [
    {
      name: "LinkedIn",
      description: "Connect with me professionally",
      url: "https://www.linkedin.com/in/vishakha-sharma-0a056032a",
      icon: <FaLinkedin />,
      color: "from-blue-500 to-cyan-400",
      glow: "group-hover:shadow-blue-500/10",
    },
    {
      name: "Instagram",
      description: "A glimpse into my creative side",
      url: "https://www.instagram.com/vishakhasharma.1412/",
      icon: <FaInstagram />,
      color: "from-pink-500 to-purple-500",
      glow: "group-hover:shadow-pink-500/10",
    },
    {
      name: "GitHub",
      description: "Explore my projects and code",
      url: "https://github.com/vishakha1412",
      icon: <FaGithub />,
      color: "from-gray-300 to-slate-500",
      glow: "group-hover:shadow-white/10",
    },
    {
      name: "Email",
      description: "Let's get in touch",
      url: "mailto:vish60617@gmail.com",
      icon: <FaEnvelope />,
      color: "from-red-400 to-orange-400",
      glow: "group-hover:shadow-red-500/10",
    },
  ];

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden bg-[#080b14] text-white flex items-center justify-center px-4 py-16 sm:px-6 pt-25  "
      style={{
        backgroundImage: "url(/bg1.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
   
      <div className="absolute inset-0 bg-[#080b14]/50" />
 
      <div className="absolute -top-32 -left-32 h-72 w-72 rounded-full bg-purple-600/20 blur-[100px]" />
      <div className="absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative z-10 w-full max-w-6xl">
 
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 mb-5">
            <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-sm text-purple-300 font-medium tracking-wide">
              CONTACT & SOCIALS
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            Let's Connect{" "}
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Professionally
            </span>
          </h1>

          <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            I'm always open to new opportunities, collaborations,
            ideas and meaningful conversations. Feel free to reach out!
          </p>
        </motion.div>

      
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.url}
              target={link.name === "Email" ? undefined : "_blank"}
              rel={link.name === "Email" ? undefined : "noopener noreferrer"}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 sm:p-7 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] shadow-lg ${link.glow}`}
            >
    
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-purple-500/5 blur-3xl transition-all duration-300 group-hover:bg-purple-500/10" />

              <div className="relative flex flex-col items-start">

         
                <div
                  className={`flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-xl bg-gradient-to-br ${link.color} text-white text-2xl sm:text-3xl shadow-lg transition-transform duration-300 group-hover:scale-110`}
                >
                  {link.icon}
                </div>

          
                <h2 className="mt-5 text-xl sm:text-2xl font-bold text-white">
                  {link.name}
                </h2>

                <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                  {link.description}
                </p>

            
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-gray-400 group-hover:text-white transition-colors">
                  <span>
                    {link.name === "Email" ? "Send an email" : "Visit profile"}
                  </span>
                  <FaArrowUpRightFromSquare className="text-xs transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
 
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-12 sm:mt-16 flex flex-col items-center"
        >
          <div className="text-center mb-6">
            <p className="text-gray-300 font-medium text-lg">
              Have a project or opportunity in mind?
            </p>
            <p className="text-gray-500 text-sm mt-2">
              I'd love to hear about it.
            </p>
          </div>

          <a
            href="mailto:vish60617@gmail.com"
            className="inline-flex items-center justify-center gap-3 rounded-xl px-6 py-3.5 w-full sm:w-auto bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 text-white font-semibold shadow-lg shadow-purple-500/10 transition-all duration-300 hover:scale-105 hover:shadow-purple-500/20"
          >
            <FaEnvelope />
            Let's Talk
          </a>

        
          <NavLink
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-gray-400 transition-all duration-300 hover:border-purple-400/30 hover:bg-white/[0.07] hover:text-white"
          >
            <FaArrowLeft className="text-xs" />
            Back to Home
          </NavLink>
        </motion.div>

      </div>
    </section>
  );
};
