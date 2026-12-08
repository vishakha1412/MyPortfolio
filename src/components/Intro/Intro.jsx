import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import React, { useEffect,useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Typewriter from 'typewriter-effect';
import { FaMousePointer } from "react-icons/fa";
import { FaGithub ,FaLinkedin} from "react-icons/fa";
import { FaDownload } from "react-icons/fa";

export const Intro = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const name = "Vishakha Sharma";
  const letters = name.split("");


  const [pos, setPos] = useState({ x: 0, y: 0 });

  const container = {
    animate: {
      transition: {
        staggerChildren: 0.15,
        repeat: Infinity,
        repeatType: "loop",
        repeatDelay: 1,
      },
    },
  };

  const child = {
    animate: {
      y: [0, -10, 0],
      opacity: [1, 0.5, 1],
      transition: {
        duration: 1,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section
      className="min-h-screen flex flex-col md:flex-row justify-center items-center px-6 py-10 text-white text-center md:text-left bg-cover bg-center mx-5 pt-25"
      style={{
        backgroundImage: 'url("/bg1.jpg")',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        zIndex: '60',
      }}
      aria-label="Intro section with animated name and role heading"
    >
    
      <div className="flex flex-col justify-center items-center md:items-start md:w-1/2 space-y-5 z-50 md:ml-20">
        
      
        <motion.div
          className="flex gap-1 flex-wrap text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold shadow-2xl p-4 sm:p-6 bg-white/20 backdrop-blur-md rounded-lg text-cyan-100  font-serif    "
          variants={container}
          animate="animate"
          role="heading"
          aria-level="1"
        >
          {letters.map((char, index) => (
            <motion.span key={index} variants={child}>
              {char}
            </motion.span>
          ))}
           
        </motion.div>

       
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-[90%] sm:max-w-xl font-semibold text-cyan-100 drop-shadow-[0_0_8px_#00ffff]"
          data-aos="fade-up"
        >
          <Typewriter
            options={{
              strings: [
                "MERN Developer | Building expressive interfaces with React, Tailwind & Node ✨",
                "Passionate about crafting responsive, animated, and user-centric web experiences 💻",
               " Building Agentic AI, RAG applications, and responsive web experiences with Python, LangGraph, React & MERN 🌐",
                "Turning ideas into interactive digital realities 🚀",
               
 
              ],
              autoStart: true,
              loop: true,
              delay: 50,
              deleteSpeed: 30,
            }}
          />
        </motion.div>

    
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="text-sm sm:text-base md:text-lg max-w-[90%] sm:max-w-xl text-white/90 font-light leading-relaxed"
          data-aos="fade-up"
        >
         I'm a Third-year Computer Science student specializing in Data Science and a passionate full-stack developer. I enjoy building responsive, scalable web applications and am currently exploring Generative AI through hands-on projects. I'm driven by curiosity, continuous learning, and solving real-world problems.
        </motion.p>

     
        
<motion.div
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: 2.5, duration: 0.8 }}
  className="flex flex-col sm:flex-row items-center gap-4"
  data-aos="fade-up"
>
   
  <div className="flex items-center gap-3">
   
    <a
      href="/VishakhaResume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Preview Resume"
      className="px-4 py-2 rounded-lg font-semibold text-black shadow-lg transition-all duration-300 bg-gradient-to-r from-fuchsia-300 via-slate-300 to-cyan-300 hover:from-purple-500 hover:via-cyan-500 hover:to-blue-500 hover:scale-105 hover:shadow-xl font-serif hover:text-white"
    >
      Preview Resume
    </a>

   
    <a
      href="/VishakhaResume.pdf"
      download="VishakhaResume.pdf"
      aria-label="Download Resume"
      title="Download Resume"
      className="p-3 rounded-full text-black shadow-lg transition-all duration-300 bg-gradient-to-r from-fuchsia-300 via-slate-300 to-cyan-300 hover:from-purple-500 hover:via-cyan-500 hover:to-blue-500 hover:scale-110 hover:shadow-xl hover:text-white"
    >
      <FaDownload className="w-5 h-5" />
    </a>
  </div>

  
  <div className="flex items-center justify-center gap-4 mt-4 sm:mt-0">
    <a
      href="https://github.com/vishakha1412"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit GitHub Profile"
      className="inline-block p-2 rounded-full bg-gradient-to-r from-fuchsia-300 via-slate-300 to-cyan-300 hover:from-purple-500 hover:via-cyan-500 hover:to-blue-500 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"
    >
      <FaGithub className="w-6 h-6 text-black hover:text-white drop-shadow-[0_0_6px_#00ffff] animate-pulse" />
    </a>

    <a
      href="https://www.linkedin.com/in/vishakha-sharma-0a056032a"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit LinkedIn Profile"
      className="inline-block p-2 rounded-full bg-gradient-to-r from-fuchsia-300 via-slate-300 to-cyan-300 hover:from-purple-500 hover:via-cyan-500 hover:to-blue-500 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"
    >
      <FaLinkedin className="w-6 h-6 text-black hover:text-white drop-shadow-[0_0_6px_#00ffff] animate-pulse" />
    </a>
  </div>
</motion.div>

      </div>

    
      <motion.div
  initial={{ opacity: 0, x: 50 }}
  animate={{ opacity: 1, x: 0 }}
  whileHover={{
    scale: 1.05,
     
  }}
  transition={{ duration: 0.8 }}
  className="md:w-1/2 flex justify-center mt-10 md:mt-0 relative"
  data-aos="fade-left"
>
  <img
    src="/intro-image.png"
    alt="Tech girl working on laptop"
    className="w-72 sm:w-96 md:w-120 lg:w-150 h-auto object-contain drop-shadow-[0_0_8px_#00ffff]"
  />
</motion.div>
    </section>
  );
};
