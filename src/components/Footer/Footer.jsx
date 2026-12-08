
import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaArrowUp } from "react-icons/fa";

export const Footer = () => {
  const socialLinks = [
    {
      icon: <FaGithub />,
      link: "https://github.com/vishakha1412",
      label: "GitHub",
    },
    {
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/vishakha-sharma-0a056032a",
      label: "LinkedIn",
    },
    {
      icon: <FaInstagram />,
      link: "https://www.instagram.com/vishakhasharma.1412/",
      label: "Instagram",
    },
    {
      icon: <FaEnvelope />,
      link: "mailto:vish60617@gmail.com",
      label: "Email",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#080b14] text-white border-t border-white/10">

    
      <div className="absolute bottom-0 left-1/4 w-72 h-40 bg-purple-600/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-40 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-10">

      
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

       
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <h2 className="text-2xl font-bold">
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Vishakha
              </span>
              <span className="text-white">.</span>
            </h2>

            <p className="text-sm text-gray-400 mt-2 max-w-xs">
              Building, learning and exploring technology one project at a time.
            </p>
          </motion.div>

       
          <div className="flex items-center gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.link}
                target={social.label !== "Email" ? "_blank" : undefined}
                rel={social.label !== "Email" ? "noopener noreferrer" : undefined}
                aria-label={social.label}
                title={social.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.1 }}
                className="w-11 h-11 flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-400 hover:text-white hover:border-purple-400/40 hover:bg-purple-500/10 transition-colors"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>

          
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{ y: -4 }}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-purple-300 transition-colors"
          >
            Back to top
            <span className="w-9 h-9 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center">
              <FaArrowUp />
            </span>
          </motion.button>
        </div>

     
        <div className="border-t border-white/10 my-8" />

 
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-gray-500 text-center">
          <p>
            © {new Date().getFullYear()} Vishakha Sharma. All rights reserved.
          </p>

          <p>
            Designed & built with <span className="text-purple-400">♥</span> and React.
          </p>
        </div>
      </div>
    </footer>
  );
};
