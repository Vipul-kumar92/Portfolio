import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const ProjectCard = ({
  title,
  tech,
  img,
  githubLink,
}) => (
  <motion.div
    whileHover={{ y: -10 }}
    transition={{ type: "spring", stiffness: 200 }}
    className="bg-cardBg border border-white/5 rounded-2xl overflow-hidden group shadow-xl"
  >
    <div className="h-52 relative overflow-hidden">
      <img
        src={img}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
      />
      <div className="absolute inset-0 bg-darkBg/40 group-hover:bg-transparent transition" />
    </div>

    <div className="p-6">
      <h4 className="text-xl font-bold mb-1">{title}</h4>
      <p className="text-gray-500 text-sm mb-6">{tech}</p>

      <div className="flex gap-4">
        {/* GitHub */}
        <a
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs bg-white/5 px-4 py-2 rounded-lg flex items-center gap-2
                     transition-all duration-300 hover:scale-110 hover:ring-1
                     hover:ring-white/60 hover:shadow-[0_0_12px_rgba(255,255,255,0.6)]"
        >
          <Github size={14} /> Code
        </a>
        <button className="cursor-pointer text-xs bg-linear-to-r from-accent-green to-emerald-600 text-black font-bold py-2 px-4 rounded-lg hover:scale-110 flex items-center gap-2">Live Demo<ExternalLink size={14}/></button>

            </div>
    </div>
  </motion.div>
);

export default ProjectCard;
      