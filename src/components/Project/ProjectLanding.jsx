import { useNavigate } from "react-router-dom";
import { domains } from "./domain";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const ProjectLanding = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      className="p-8 min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-black to-gray-800"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        backgroundImage: 'url("/bg1.jpg")',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      
      <motion.h1
        className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 mb-12 text-center"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        Explore Projects by Domain
      </motion.h1>

    
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-8 justify-items-center"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.15 }
          }
        }}
      >
        {domains.map(({ name, icon, color, description }) => (
          <motion.button
            key={name}
            onClick={() => navigate(`/projects/${name}`)}
            className={`w-full  flex flex-col items-center justify-center gap-3 px-6 py-8 rounded-2xl shadow-xl bg-gradient-to-r ${color} text-white transition-all  bg-white/20 duration-500 hover:scale-105 hover:shadow-[0_0_25px_#00ffff] border-2`}
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            whileHover={{ rotate: 1 }}
            whileTap={{ scale: 0.95 }}
          >
             
            <motion.span
              className="text-4xl"
              whileHover={{ scale: 1.2, rotate: 10 }}
              transition={{ duration: 0.3 }}
            >
              {icon}
            </motion.span>

         
            <span className="text-lg sm:text-xl font-bold font-serif tracking-wide">
              {name}
            </span>

          
            <p className="text-sm text-gray-200 text-center font-light">
              {description}
            </p>
          </motion.button>
        ))}
      </motion.div>

     
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-12 flex justify-center"
      >
        <NavLink
          to="/experience"
          className="px-6 py-3 rounded-lg font-semibold text-black shadow-lg transition-all duration-300 bg-gradient-to-r from-fuchsia-400 via-slate-300 to-cyan-400 hover:from-purple-500 hover:via-cyan-500 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 text-center hover:scale-105 hover:shadow-xl font-serif hover:text-white"
        >
          Explore My Experience 🚀
        </NavLink>
      </motion.div>
    </motion.div>
  );
};

export default ProjectLanding;
