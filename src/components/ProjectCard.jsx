import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { motion } from "framer-motion";

function ProjectCard({
  image,
  title,
  description,
  github,
  demo,
}) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-3xl overflow-hidden border border-[#ece6e1] shadow-sm"
    >
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-60 w-full object-cover hover:scale-110 transition duration-700"
        />
      </div>

      <div className="p-6">

        <h3 className="text-2xl font-semibold">
          {title}
        </h3>

        <p className="mt-3 text-gray-600">
          {description}
        </p>

        <div className="flex gap-4 mt-6">

          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border px-4 py-2 rounded-xl"
          >
            <FaGithub />
            Code
          </a>

          <a
            href={demo}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-[#d7c5b8] px-4 py-2 rounded-xl"
          >
            Demo
            <FiExternalLink />
          </a>

        </div>

      </div>
    </motion.div>
  );
}

export default ProjectCard;