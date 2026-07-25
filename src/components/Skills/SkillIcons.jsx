import { 
  FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaNodeJs, FaDatabase, FaLock,
  FaJava, FaPython, FaCode,
  FaBrain, FaProjectDiagram, FaChartLine, FaCogs,
  FaPaintBrush, FaLaptopCode,
  FaGitAlt, FaCodeBranch, FaVial, FaMobileAlt, FaBootstrap, FaGoogle,
  FaCloudUploadAlt, FaServer
} from 'react-icons/fa'

const skillIcons = {
 
  HTML: <FaHtml5 className="text-orange-500 text-2xl" />,
  CSS: <FaCss3Alt className="text-blue-500 text-2xl" />,
  JavaScript: <FaJsSquare className="text-yellow-400 text-2xl" />,
  TypeScript: <FaJsSquare className="text-blue-400 text-2xl" />,
  React: <FaReact className="text-cyan-400 text-2xl" />,
  "Next.js": <FaReact className="text-gray-700 text-2xl" />,
  "Tailwind CSS": <FaPaintBrush className="text-teal-400 text-2xl" />,
  "Node.js": <FaNodeJs className="text-green-500 text-2xl" />,
  "Express.js": <FaServer className="text-gray-600 text-2xl" />,
  MongoDB: <FaDatabase className="text-green-600 text-2xl" />,
  Mongoose: <FaDatabase className="text-green-400 text-2xl" />,
  Redux: <FaReact className="text-purple-500 text-2xl" />,
  "REST APIs": <FaProjectDiagram className="text-indigo-500 text-2xl" />,
  "JWT Authentication": <FaLock className="text-red-500 text-2xl" />,

 
  Java: <FaJava className="text-red-600 text-2xl" />,
  Python: <FaPython className="text-yellow-500 text-2xl" />,
  c: <FaCode className="text-gray-700 text-2xl" />,

 
  NumPy: <FaBrain className="text-blue-400 text-2xl" />,
  Pandas: <FaBrain className="text-teal-400 text-2xl" />,
  LangChain: <FaCogs className="text-purple-500 text-2xl" />,
  "RAG architecture": <FaProjectDiagram className="text-indigo-500 text-2xl" />,
  "EDA(Exploratory data analysis)": <FaChartLine className="text-green-500 text-2xl" />,
  "Vector Databases": <FaDatabase className="text-pink-500 text-2xl" />,
  ChromaDB: <FaDatabase className="text-purple-400 text-2xl" />,
  "Mistral AI": <FaBrain className="text-orange-400 text-2xl" />,
  "Prompt Engineering": <FaCogs className="text-gray-600 text-2xl" />,
  "Scikit-learn": <FaBrain className="text-yellow-400 text-2xl" />,
  "Basic Machine Learning": <FaBrain className="text-green-400 text-2xl" />,
  LangGraph: <FaProjectDiagram className="text-blue-500 text-2xl" />,

  
  Canva: <FaPaintBrush className="text-pink-400 text-2xl" />,

 
  Git: <FaGitAlt className="text-red-500 text-2xl" />,
  "VS Code": <FaCodeBranch className="text-blue-500 text-2xl" />,
  Postman: <FaVial className="text-orange-500 text-2xl" />,
  "Responsive Design": <FaMobileAlt className="text-green-500 text-2xl" />,
  "API Integration": <FaProjectDiagram className="text-indigo-500 text-2xl" />,
  Bootstrap: <FaBootstrap className="text-purple-600 text-2xl" />,
  DSA: <FaCode className="text-gray-700 text-2xl" />,
  colabNotebook: <FaGoogle className="text-blue-500 text-2xl" />,

  // Deployment
  vercel: <FaCloudUploadAlt className="text-black text-2xl" />,
  Render: <FaServer className="text-green-500 text-2xl" />
}


export default skillIcons
